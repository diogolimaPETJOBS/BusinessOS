# BusinessOS — Technical Specification

Status: Draft v1
Audience: developer or AI agent implementing the scaffold and initial build
Companion docs: `01-briefing.md` (product briefing), `02-prd.md` (product requirements / field-level detail)

This document defines *how* BusinessOS is built: architecture, folder structure, content layer, routing, design tokens, component inventory, Storybook setup, the AI-agent data-access contract, and baseline tooling. It intentionally does not restate field-by-field content requirements — see `02-prd.md` for that — but it defines the schema *mechanism* those fields live in.

---

## 1. Architecture Overview

BusinessOS is a classic Next.js webapp (App Router, TypeScript) with **no database**. The system of record is a tree of plain **Markdown files with YAML frontmatter** on local disk, under a top-level `/content` directory.

```
                         ┌─────────────────────────────┐
                         │      /content/**/*.md       │
                         │  (YAML frontmatter + body)  │
                         │   = single source of truth  │
                         └───────────┬─────────────────┘
                                     │ read/write (fs)
                    ┌────────────────┼────────────────────┐
                    │                                      │
         ┌──────────▼──────────┐               ┌───────────▼────────────┐
         │   Next.js app        │               │  AI agents / skills     │
         │  (Server Components,  │              │  (operate directly on   │
         │   Route Handlers)     │              │   the same files on     │
         │        via             │             │   disk, no API layer    │
         │   lib/content/*        │             │   required)             │
         └──────────┬────────────┘              └─────────────────────────┘
                    │
         ┌──────────▼────────────┐
         │  UI (shadcn/ui, cards, │
         │  sidebar, forms)        │
         └─────────────────────────┘
```

Key properties:

- **Files are the API.** The Next.js app and any AI agent both read/write the same `.md` files. There is no hidden serialization format and no sync step between "the app's data" and "the agent's data" — they are the same bytes on disk.
- **A thin content-access layer (`lib/content/`)** is the only code that should parse/serialize frontmatter. Server Components and Route Handlers call it; it is also the reference implementation an agent/skill should imitate (or literally import, if the agent runs in the same Node process/tooling context) when it needs to edit content directly.
- **No client-side database, no ORM, no external API calls required for core functionality.** All reads happen server-side (Server Components / Route Handlers) using Node's `fs` module against the local `/content` tree.
- **Validation lives in `lib/schemas/`** (Zod), shared by both the write path in `lib/content/` and any form UI, so structural invariants (required fields, types, enums) are enforced in one place regardless of whether the write originates from the UI or from an agent going through the same helpers.
- **Future migration path (not built now):** `lib/content/` is deliberately the *only* layer that touches the filesystem. When/if Supabase becomes the backing store, only this layer needs to change (e.g. swap `fs.readFile`/`fs.writeFile` for Postgres queries against tables mirroring the frontmatter schemas) — routes, components, and Zod schemas should not need to change. This is a documented future direction only; nothing in this phase depends on it.

---

## 2. Repo / Folder Structure

Proposed full project tree (scaffold target for the next phase):

```
business-os/
├── app/
│   ├── layout.tsx                      # root layout: sidebar + shell
│   ├── page.tsx                        # dashboard / overview
│   ├── globals.css                     # Tailwind base + design tokens
│   │
│   ├── founder/
│   │   ├── objetivo/
│   │   │   └── page.tsx                # single-record page
│   │   └── estilo-de-vida/
│   │       └── page.tsx                # single-record page
│   │
│   ├── direcao/
│   │   ├── mapa-do-mercado/
│   │   │   └── page.tsx
│   │   ├── mapa-de-problemas/
│   │   │   └── page.tsx
│   │   ├── perfil-ideal-de-cliente/
│   │   │   └── page.tsx
│   │   ├── tese-de-valor/
│   │   │   └── page.tsx
│   │   └── oferta/
│   │       └── page.tsx                # single-record page (shared entity, see §4)
│   │
│   ├── validacao/
│   │   ├── oferta/
│   │   │   └── page.tsx                # same underlying content/offer.md, validation-context view
│   │   └── primeiros-clientes/
│   │       ├── page.tsx                # collection: card grid/list
│   │       └── [slug]/
│   │           └── page.tsx            # single customer record
│   │
│   ├── caixa/
│   │   ├── fluxo-de-caixa/
│   │   │   └── page.tsx                # collection: cashflow entries
│   │   └── erp/
│   │       ├── page.tsx                # collection: transactions/records
│   │       └── [slug]/
│   │           └── page.tsx
│   │
│   └── api/
│       └── content/
│           └── [...path]/
│               └── route.ts            # optional: generic REST-ish read/write route
│                                        # (used by client components that need to mutate;
│                                        #  Server Actions are the default and preferred path)
│
├── components/
│   ├── ui/                             # shadcn/ui primitives (generated, not hand-authored)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── select.tsx
│   │   ├── card.tsx
│   │   ├── toggle-group.tsx
│   │   ├── sidebar.tsx
│   │   └── ...
│   │
│   ├── layout/
│   │   ├── AppSidebar.tsx              # custom composite, wraps ui/sidebar
│   │   ├── PageHeader.tsx
│   │   └── AppShell.tsx
│   │
│   ├── content/
│   │   ├── EntityCard.tsx              # renders one entity as a card
│   │   ├── CardGrid.tsx
│   │   ├── CardList.tsx
│   │   ├── ViewToggle.tsx              # grid/list switch, persists to localStorage
│   │   ├── EmptyState.tsx
│   │   └── fields/
│   │       ├── TextField.tsx
│   │       ├── TextareaField.tsx
│   │       ├── NumberField.tsx
│   │       ├── DateField.tsx
│   │       └── SelectField.tsx
│   │
│   └── dashboard/
│       ├── SectionSummaryWidget.tsx
│       └── RecentActivityWidget.tsx
│
├── content/
│   ├── founder/
│   │   ├── objetivo.md                 # single-record file
│   │   └── estilo-de-vida.md
│   │
│   ├── direcao/
│   │   ├── mapa-do-mercado.md
│   │   ├── mapa-de-problemas.md
│   │   ├── perfil-ideal-de-cliente.md
│   │   ├── tese-de-valor.md
│   │   └── oferta.md                   # shared with Validação > Oferta
│   │
│   ├── validacao/
│   │   └── primeiros-clientes/         # collection: one file per customer
│   │       ├── cliente-001-acme.md
│   │       └── cliente-002-beta.md
│   │
│   └── caixa/
│       ├── fluxo-de-caixa/             # collection: one file per entry (or per month, see §3)
│       │   └── 2026-07.md
│       └── erp/                        # collection: one file per record
│           └── registro-001.md
│
├── lib/
│   ├── content/
│   │   ├── read.ts                     # getEntity(), getCollection()
│   │   ├── write.ts                    # saveEntity(), createEntity()
│   │   ├── paths.ts                    # path-building conventions, slugify()
│   │   └── types.ts                    # ContentEntity<T> generic interface
│   │
│   ├── schemas/
│   │   ├── objetivo.schema.ts
│   │   ├── estiloDeVida.schema.ts
│   │   ├── mapaDoMercado.schema.ts
│   │   ├── mapaDeProblemas.schema.ts
│   │   ├── perfilIdealDeCliente.schema.ts
│   │   ├── teseDeValor.schema.ts
│   │   ├── oferta.schema.ts
│   │   ├── cliente.schema.ts
│   │   ├── fluxoDeCaixaEntry.schema.ts
│   │   └── erpRecord.schema.ts
│   │
│   └── utils.ts                        # cn() helper etc. (shadcn convention)
│
├── stories/                            # OR colocated *.stories.tsx next to components
│   ├── Card.stories.tsx
│   ├── CardGrid.stories.tsx
│   ├── AppSidebar.stories.tsx
│   └── ViewToggle.stories.tsx
│
├── .storybook/
│   ├── main.ts
│   └── preview.ts
│
├── public/
│   └── fonts/                          # if self-hosting Inter instead of next/font
│
├── docs/
│   ├── 01-briefing.md
│   ├── 02-prd.md
│   └── 03-spec.md                      # this file
│
├── next.config.ts
├── tailwind.config.ts
├── components.json                     # shadcn/ui config
├── tsconfig.json
├── package.json
├── .eslintrc.json
└── .prettierrc
```

Notes:

- Route folder names use kebab-case, accented characters stripped (`direcao`, not `direção`) to avoid URL-encoding friction; page-visible labels keep the Portuguese with accents.
- `app/validacao/oferta/page.tsx` and `app/direcao/oferta/page.tsx` both read the **same** `content/direcao/oferta.md` file through `lib/content`, just render different views (see §4 and PRD for what differs).
- Prefer **Server Actions** (`"use server"` functions colocated with pages, or in `lib/content/write.ts` exported as server actions) as the default write path from UI forms. The `app/api/content/[...path]/route.ts` handler is optional/secondary — include it only if a client-side fetch-based write path is actually needed (e.g. for non-form interactions); do not build both paths speculatively.

---

## 3. Content Layer Design

### 3.1 Two file-organization patterns

| Page type | Disk layout | Example |
|---|---|---|
| **Single-record** (one entity per page, e.g. Objetivo, Estilo de Vida, the 5 Direção pages, Oferta) | One `.md` file at a fixed, known path | `content/founder/objetivo.md` |
| **Collection** (many records per page, rendered as card grid/list, e.g. Primeiros Clientes, Fluxo de Caixa, ERP) | A directory containing one `.md` file per record | `content/validacao/primeiros-clientes/cliente-001-acme.md` |

For collections, each file's name is a stable slug (`{3-digit-sequence}-{kebab-case-label}.md` or similar — PRD may refine per-entity), so records can be referenced by filename alone (used as the route param, e.g. `/validacao/primeiros-clientes/cliente-001-acme`).

Fluxo de Caixa may reasonably be one file per month (`2026-07.md`) with an array of entries in frontmatter, *or* one file per transaction — this is a PRD-level judgment call (volume/granularity), but the mechanism (directory of dated/slugged `.md` files under `lib/content`) is the same either way. Default recommendation: one file per month with an `entries: []` array in frontmatter, since cashflow entries are numerous and month is a natural aggregation boundary; ERP records default to one file per record since they represent discrete business entities (invoices, assets, etc.) that may need independent frontmatter.

### 3.2 File naming conventions

- All content files: `kebab-case.md`, ASCII only (accents stripped, so `estilo-de-vida.md` not `estilo-de-vida.md` with special chars — Portuguese content in the body/frontmatter values is unaffected, only filenames are constrained).
- Collection item slugs: `{sequence}-{slug}.md` (e.g. `cliente-001-acme.md`) to keep a stable, human-scannable sort order in a plain file listing, independent of any `createdAt` field.
- One frontmatter schema version per entity type, tracked via a `schemaVersion: 1` field (see §3.4) to allow safe future migrations.

### 3.3 Generic entity interface

```ts
// lib/content/types.ts

/** A single content file: parsed frontmatter + raw Markdown body. */
interface ContentEntity<TFrontmatter> {
  /** Relative path from /content, e.g. "founder/objetivo.md" */
  path: string;
  /** Filename-derived slug, used as route param for collection items. */
  slug: string;
  /** Parsed + Zod-validated YAML frontmatter. */
  frontmatter: TFrontmatter;
  /** Raw Markdown body (freeform narrative/notes), excluding the frontmatter block. */
  body: string;
}

/** Base fields every frontmatter schema should include. */
interface BaseFrontmatter {
  schemaVersion: number;
  title: string;
  updatedAt: string; // ISO 8601
  createdAt: string; // ISO 8601
}
```

Example concrete schema (illustrative only — PRD owns the authoritative field list per entity):

```ts
// lib/schemas/objetivo.schema.ts
import { z } from "zod";

export const ObjetivoFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),
  metaAnual: z.string().optional(),
  horizonteTemporal: z.string().optional(),
  status: z.enum(["rascunho", "ativo", "revisao"]).default("rascunho"),
});

export type ObjetivoFrontmatter = z.infer<typeof ObjetivoFrontmatterSchema>;
```

### 3.4 Libraries

| Concern | Library | Why |
|---|---|---|
| Parse/serialize frontmatter + body | `gray-matter` | Standard, minimal, battle-tested; returns `{ data, content }` which maps directly onto `ContentEntity.frontmatter` / `.body`. |
| Schema validation | `zod` | Type-safe parsing, shared between server read/write code and any client-side form validation; `z.infer` gives us TS types for free. |

### 3.5 Read/write contract (`lib/content/`)

```ts
// lib/content/read.ts (signatures, illustrative)
function getEntity<T>(relativePath: string, schema: ZodSchema<T>): ContentEntity<T>;
function getCollection<T>(relativeDirPath: string, schema: ZodSchema<T>): ContentEntity<T>[];

// lib/content/write.ts (signatures, illustrative)
function saveEntity<T>(relativePath: string, frontmatter: T, body: string): void;
function createEntity<T>(relativeDirPath: string, slug: string, frontmatter: T, body: string): ContentEntity<T>;
```

Behavior:

- `getEntity` / `getCollection` read via `fs.readFileSync`, parse via `gray-matter`, validate `data` against the passed Zod schema, and throw a descriptive error (surfaced as a Next.js error boundary / not a silent failure) on validation failure, so malformed content is caught early rather than rendered broken.
- `saveEntity` re-serializes frontmatter + body via `gray-matter.stringify` and writes atomically (write to temp file, then rename) to avoid partial writes if the process is interrupted mid-save.
- `saveEntity` always re-stamps `updatedAt` to the current ISO timestamp before writing.
- All paths are resolved relative to a single `CONTENT_ROOT` constant (`path.join(process.cwd(), "content")`) — no path ever escapes this root; `lib/content/paths.ts` should validate/sanitize any user- or agent-supplied slug before building a filesystem path (basic traversal-attack hygiene, even though this is a local single-user app).

---

## 4. Routing Plan

| # | Section | Sitemap item | Route | Page type |
|---|---|---|---|---|
| 1 | Founder | Objetivo | `/founder/objetivo` | Single-record |
| 2 | Founder | Estilo de vida | `/founder/estilo-de-vida` | Single-record |
| 3 | Direção | Mapa do Mercado | `/direcao/mapa-do-mercado` | Single-record |
| 4 | Direção | Mapa de Problemas | `/direcao/mapa-de-problemas` | Single-record |
| 5 | Direção | Perfil Ideal de Cliente | `/direcao/perfil-ideal-de-cliente` | Single-record |
| 6 | Direção | Tese de Valor | `/direcao/tese-de-valor` | Single-record |
| 7 | Direção | Oferta | `/direcao/oferta` | Single-record |
| 8 | Validação | Oferta *(same entity as #7, different view)* | `/validacao/oferta` | Single-record |
| 9 | Validação | Primeiros clientes | `/validacao/primeiros-clientes` (+ `/validacao/primeiros-clientes/[slug]`) | Collection (grid/list) |
| 10 | Caixa | Fluxo de Caixa | `/caixa/fluxo-de-caixa` | Collection (grid/list) |
| 11 | Caixa | ERP | `/caixa/erp` (+ `/caixa/erp/[slug]`) | Collection (grid/list) |

Plus:

- `/` — dashboard/overview (not a sitemap item, but the app's landing page; see §6).

Nav structure (4 top-level sections, matching the sitemap groupings): **Founder**, **Direção**, **Validação**, **Caixa** — each a collapsible group in the sidebar containing its child routes.

---

## 5. Design Tokens

Minimalist, black & white, Inter font, rounded corners. No accent color in v1 — grayscale alone is used for hover/active/border states, since the founder's brief said "maybe one accent... default to none unless justified" and nothing in the spec's interaction set (hover on nav items, selected view toggle, focus rings) requires color to be legible or distinguishable; a slightly darker/lighter gray plus a border communicates state at the same clarity as an accent would, without breaking the black-and-white constraint. Revisit only if usability testing shows state changes are missed.

### 5.1 Color scale (grayscale)

Defined as CSS variables (consumed via Tailwind theme extension, compatible with shadcn's CSS-variable-based theming):

```css
/* app/globals.css */
:root {
  --background: 0 0% 100%;       /* white */
  --foreground: 0 0% 9%;         /* near-black text */

  --card: 0 0% 100%;
  --card-foreground: 0 0% 9%;

  --border: 0 0% 89%;            /* light gray border */
  --input: 0 0% 89%;

  --muted: 0 0% 96%;             /* subtle backgrounds */
  --muted-foreground: 0 0% 45%;  /* secondary text */

  --accent: 0 0% 94%;            /* hover background (sidebar nav items, etc.) */
  --accent-foreground: 0 0% 9%;

  --primary: 0 0% 9%;            /* near-black, for primary buttons */
  --primary-foreground: 0 0% 100%;

  --secondary: 0 0% 96%;
  --secondary-foreground: 0 0% 9%;

  --destructive: 0 84% 60%;      /* reserved: only non-grayscale value, error states only */
  --destructive-foreground: 0 0% 100%;

  --ring: 0 0% 9%;               /* focus ring */
  --radius: 0.5rem;
}

.dark {
  --background: 0 0% 7%;
  --foreground: 0 0% 96%;
  --card: 0 0% 10%;
  --card-foreground: 0 0% 96%;
  --border: 0 0% 20%;
  --input: 0 0% 20%;
  --muted: 0 0% 14%;
  --muted-foreground: 0 0% 63%;
  --accent: 0 0% 16%;
  --accent-foreground: 0 0% 96%;
  --primary: 0 0% 96%;
  --primary-foreground: 0 0% 9%;
  --secondary: 0 0% 14%;
  --secondary-foreground: 0 0% 96%;
  --ring: 0 0% 82%;
}
```

`--destructive` (red) is the one deliberate exception — reserved strictly for destructive-action confirmation and validation-error states, never for decoration or emphasis, so it doesn't erode the black-and-white identity. Dark mode is included as a low-cost default (shadcn ships it for free); it is not a v1 requirement but should not be actively broken.

### 5.2 Typography

Font: **Inter** (via `next/font/google`, self-hosted through Next's font optimization — no external font request at runtime).

Type scale (Tailwind font-size tokens):

| Token | Size / line-height | Usage |
|---|---|---|
| `text-xs` | 0.75rem / 1rem | Metadata, timestamps, card labels |
| `text-sm` | 0.875rem / 1.25rem | Body text (default UI text), form inputs |
| `text-base` | 1rem / 1.5rem | Card titles, body copy in the Markdown-rendered narrative section |
| `text-lg` | 1.125rem / 1.75rem | Section headers within a page |
| `text-xl` | 1.25rem / 1.75rem | PageHeader title |
| `text-2xl` | 1.5rem / 2rem | Dashboard hero/summary numbers |

Font weights: 400 (body), 500 (emphasis, card titles), 600 (page headers).

### 5.3 Radius scale

```css
--radius: 0.5rem;              /* base, 8px */
--radius-sm: calc(var(--radius) - 4px);  /* 4px — small controls, badges */
--radius-md: calc(var(--radius) - 2px);  /* 6px — inputs, buttons */
--radius-lg: var(--radius);              /* 8px — cards, panels */
--radius-xl: calc(var(--radius) + 4px);  /* 12px — modals, larger surfaces */
```

Matches shadcn's default `radius` variable convention so generated components pick these up automatically via `components.json`.

### 5.4 Spacing scale

Use Tailwind's default spacing scale (4px base unit) as-is — no override needed. Standard usage conventions for this app:

| Context | Spacing |
|---|---|
| Card internal padding | `p-4` (16px) |
| Card grid gap | `gap-4` (16px) |
| Sidebar nav item padding | `px-3 py-2` |
| Page content max-width / margin | `max-w-5xl mx-auto px-6` |
| Section vertical rhythm | `space-y-6` between major blocks |

### 5.5 Tailwind theme extension (shape, not full file)

```ts
// tailwind.config.ts (excerpt)
export default {
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
      },
      borderRadius: {
        lg: "var(--radius-lg)",
        md: "var(--radius-md)",
        sm: "var(--radius-sm)",
        xl: "var(--radius-xl)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
};
```

---

## 6. Component Inventory

### 6.1 shadcn/ui primitives to install first

Install via `npx shadcn@latest add <name>` (execution deferred to the scaffold phase — listed here for planning only):

`button`, `input`, `textarea`, `select`, `label`, `card`, `sidebar`, `toggle-group`, `separator`, `badge`, `dialog` (for edit/create forms if modal-based), `sonner` or `toast` (save confirmations), `skeleton` (loading states), `scroll-area`.

### 6.2 Custom composites to build

| Component | Purpose | Notes |
|---|---|---|
| `AppShell` | Root layout wrapper: sidebar + main content area | Wraps `ui/sidebar` |
| `AppSidebar` | Left nav, grouped by the 4 top-level sections, hover background state on items, active-route highlighting | Built on `ui/sidebar`; hover uses `--accent` |
| `PageHeader` | Title + optional description + optional action button (e.g. "New client") for each page | Used on every route |
| `EntityCard` | Renders one entity (single-record or collection item) as a card: title, key frontmatter fields as metadata, snippet of body | Base building block for both grid and list |
| `CardGrid` | Responsive grid layout of `EntityCard`s | For collection pages |
| `CardList` | Vertical list/row layout of `EntityCard`s (denser, more metadata visible per row) | Alternate view for collection pages |
| `ViewToggle` | Grid/list switch; persists choice to `localStorage` (key convention: `bos:view:{routeSegment}`) | Built on `ui/toggle-group` |
| `EmptyState` | Shown when a collection has zero records, or a single-record file doesn't exist yet | Includes a CTA to create/fill in the record |
| `FrontmatterField/*` | Typed field inputs bound to a Zod schema field: `TextField`, `TextareaField`, `NumberField`, `DateField`, `SelectField` | Each wraps the corresponding shadcn primitive + label + validation error display |
| `SectionSummaryWidget` | Dashboard widget summarizing one section's state (e.g. "3 of 5 Direção pages filled in") | Reads across `lib/content` at dashboard-load time |
| `RecentActivityWidget` | Dashboard widget listing most recently `updatedAt` entities across all content | Simple sort over collected entities |

### 6.3 View-toggle persistence contract

```ts
// components/content/ViewToggle.tsx (behavior, illustrative)
type ViewMode = "grid" | "list";
const STORAGE_KEY_PREFIX = "bos:view:";
// on mount: read localStorage[STORAGE_KEY_PREFIX + routeSegment], default "grid"
// on change: setViewMode(mode) + localStorage.setItem(...)
```

---

## 7. Storybook Setup Plan

- Use the official Next.js + Storybook integration (`npx storybook@latest init`, detects Next.js and wires the Next.js framework preset — App Router, `next/font`, `next/image`, path aliases, and Tailwind all need to resolve inside Storybook the same as in the app). Deferred to the scaffold phase; listed here as the intended setup path only.
- Stories live colocated with components (`components/**/*.stories.tsx`) rather than in a separate `/stories` tree, so a component and its story move together — the `stories/` folder shown in §2 is an acceptable alternative if colocation proves noisy, but colocation is the default recommendation.
- `.storybook/main.ts` must include the Tailwind global stylesheet (`app/globals.css`) via `.storybook/preview.ts` so design tokens and utility classes render correctly inside Storybook.
- **First stories to write** (in priority order, since these are the highest-reuse primitives):
  1. `EntityCard` — default, with-long-title, with-missing-fields (tests `EmptyState`-adjacent edge cases) variants.
  2. `AppSidebar` — default state, active-route state, hover state (Storybook interaction test or just a documented control).
  3. `ViewToggle` — grid-selected / list-selected states.
  4. `CardGrid` / `CardList` — populated with 3–6 mock `EntityCard`s to check spacing/wrapping.
- Mock content for stories should use small inline fixture objects matching the Zod-inferred types (e.g. `ObjetivoFrontmatter`), not live reads from `/content`, so stories remain deterministic and don't depend on the founder's actual data.

---

## 8. Data Flow for Agent Access

This is the core AI-native requirement: an agent/skill must be able to read a page's current state and write updates without going through any HTTP API — direct file access is the contract.

### 8.1 Read contract

1. Agent knows (or discovers, e.g. via `docs/03-spec.md` §4's routing table + §3.1) that a given sitemap item corresponds to a specific path under `/content`, e.g. Founder > Objetivo → `content/founder/objetivo.md`.
2. Agent reads the raw file (`fs.readFile` or equivalent) and parses it with `gray-matter` (or any YAML-frontmatter-aware parser — the format is plain and not tied to a specific library on the agent side).
3. Frontmatter fields correspond exactly to the Zod schema in `lib/schemas/objetivo.schema.ts` — the agent's understanding of "what fields exist and what type they are" comes from that schema file (or from the PRD's field documentation, which should stay in sync with it).
4. The Markdown body is freeform — the agent may read it for narrative context (founder's notes, rationale) but should not assume it has structure beyond plain Markdown.

### 8.2 Write contract

1. Agent parses the existing file (per §8.1) to get current `{ data, content }`.
2. Agent modifies specific frontmatter keys (e.g. updates `metaAnual`), and/or appends/edits body text — partial updates preserve all untouched fields and untouched body content; an agent must never write a frontmatter block that drops fields it doesn't know about (i.e. read-modify-write, never blind-overwrite).
3. Agent re-serializes via `gray-matter.stringify(content, data)` and writes the file back to the same path.
4. Agent sets `updatedAt` to the current ISO timestamp as part of the write (mirroring what `lib/content/write.ts`'s `saveEntity` does for UI-originated writes) so both write paths behave identically and `RecentActivityWidget` (§6.2) reflects agent edits too.
5. For collection entities (e.g. adding a new "primeiro cliente"), the agent creates a new file at `content/validacao/primeiros-clientes/{slug}.md` following the naming convention in §3.2, with `schemaVersion`, `title`, `createdAt`, `updatedAt` populated plus the entity-specific fields from `cliente.schema.ts`.

### 8.3 Contract stability guarantees

For this to be reliably implementable by an agent, the following must hold and should be treated as an implicit API contract:

- **File paths are stable.** The route ↔ file-path mapping in §4/§3 is not renamed casually; if it must change, update this spec and treat it as a breaking change for any agent/skill relying on it.
- **Frontmatter schemas are additive by default.** Prefer adding optional fields over renaming/removing existing ones. If a breaking schema change is needed, bump `schemaVersion` and keep the old field readable (migration shim in `lib/content/read.ts`) rather than silently breaking agents that still write the old shape.
- **Frontmatter is the only structured surface.** Agents should not attempt to parse structure out of the Markdown body — if a piece of data needs to be machine-readable, it belongs in frontmatter, not prose. This keeps the read/write contract unambiguous.
- **`lib/schemas/*.ts` is the canonical schema reference.** When in doubt about a field's exact key name/type/enum values, the Zod schema file — not the PRD prose, not the UI — is authoritative, since it's what actually validates both write paths.

---

## 9. Build / Tooling

Brief, since this informs (but doesn't execute) the scaffold step:

| Concern | Choice |
|---|---|
| Framework | Next.js (App Router, TypeScript) |
| Package manager | npm |
| Styling | Tailwind CSS |
| UI components | shadcn/ui (CLI-generated into `components/ui`) |
| Component workshop | Storybook (Next.js integration) |
| Content parsing | `gray-matter` |
| Schema validation | `zod` |
| Linting | ESLint (Next.js default config) |
| Formatting | Prettier |
| Font | Inter via `next/font/google` |

No test runner, CI config, or deployment target is specified in this phase — out of scope per §10.

---

## 10. Non-Goals for v1

- **No database or ORM wiring.** Content is files on disk; Supabase (or any DB) is a documented *future* migration target only (see §1), not built, configured, or connected in this phase.
- **No authentication / multi-user support.** Single local user (the founder) editing local files; no login, no sessions, no permissions model.
- **No real-time collaboration.** No websockets, no concurrent-edit conflict resolution beyond basic read-modify-write hygiene (§8.2). Last write wins.
- **No API layer beyond what's needed for the UI's own writes.** No public REST/GraphQL API is being designed for third-party consumption — the "API" for agents is direct filesystem access (§8), not an HTTP surface.
- **No deployment/hosting configuration.** This spec assumes local development; hosting considerations (if BusinessOS is ever deployed somewhere with an ephemeral filesystem, which would conflict with the "local files as source of truth" model) are explicitly deferred.
- **No mobile-specific layout work.** Responsive basics (the grid/list toggle, sidebar collapse) are reasonable, but no dedicated mobile design pass in v1.
- **No i18n framework.** Portuguese labels are hardcoded in this phase; no translation infrastructure.
