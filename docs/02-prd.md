# BusinessOS — Product Requirements Document

**Status:** Draft v1
**Owner:** Founder (solo)
**Related docs:** `01-briefing.md` (project briefing), `03-spec.md` (technical spec)

---

## 1. Summary

BusinessOS is a decision-support and knowledge-management system that acts as the "intelligence layer" of a solo founder's business. It gives the founder a single, structured place to think through and record the core artifacts of building a company — from personal purpose to market strategy to cash — and it is built AI-native from day one: every artifact is stored as a Markdown file with YAML frontmatter, so the same content the founder edits by hand through a UI can be read and written by AI agents and skills. The product is not a generic notes app or a database-backed CRM; it is an opinionated, guided workspace ("for those starting from zero") that walks a founder through eleven specific pages of business definition, organized into four sections: Founder, Direção (Direction), Validação (Validation), and Caixa (Cash).

**Goals:** give a solo founder a durable, structured record of their business thinking; make that record equally usable by humans (via UI) and AI agents (via file read/write); ship a minimal, elegant, distraction-free interface that renders content as cards rather than dense tables or forms.

**Non-goals (v1):** multi-user collaboration, authentication, a live database backend, billing, mobile apps, or any AI agent orchestration logic itself (BusinessOS provides the data substrate agents operate on — it does not ship the agents).

---

## 2. Goals & Success Criteria

BusinessOS v1 is "done" when:

1. A founder can navigate to all 11 pages (across the 4 sections) and fill out every defined field for each.
2. All data entered through the UI persists to disk as a Markdown file with YAML frontmatter, organized in a predictable file/folder structure.
3. Content edited directly on disk (e.g., by an AI agent, or by hand in a text editor) is correctly reflected back in the UI on next load, with no data loss or corruption.
4. An AI agent (external to the product) can, using only documented frontmatter field names and file locations, read any page's data and write a valid update to it without going through the UI.
5. The sidebar navigation, card grid/list toggle, and dashboard all function as specified below, on desktop and tablet viewports.
6. The UI holds to the minimalist black-and-white, Inter-font, rounded-corner design direction with no unstyled or placeholder screens across the 11 pages.

**Success is not** a specific number of users or business outcomes for v1 — this is a personal/early-access tool. Success is that the founder actually uses it to define their business and that the files it produces are clean enough for an AI agent to reliably consume.

---

## 3. Users & Use Cases

### Primary user
- **The founder** — a solo, early-stage founder ("starting from zero") using BusinessOS as their own operating system for thinking through and documenting the business. Interacts primarily through the web UI.

### Secondary "users"
- **AI agents/skills** — automated processes (e.g., a research agent, a drafting agent, a financial-modeling agent) that read existing BusinessOS files for context and write new or updated files as output. They interact only through the filesystem (Markdown + frontmatter), never through the UI.

### Use case narratives

1. **Defining personal purpose before strategy.** The founder opens Founder → Objetivo and fills in their mission, vision, and north star metric. Later, when defining Direção → Tese de Valor, they (or an agent) reference the Objetivo file to make sure the value thesis is consistent with the founder's stated purpose.
2. **ICP-driven offer drafting.** The founder fills out Direção → Perfil Ideal de Cliente in detail (pains, desires, demographics). They then ask an AI agent to "draft an Oferta based on my ICP." The agent reads the ICP's frontmatter, drafts a new Oferta markdown file (or proposes edits to the existing one) with a matching value proposition and pricing hypothesis, and the founder reviews and edits it in the UI.
3. **Validating an offer with real customers.** After defining the Oferta in Direção, the founder moves to Validação → Oferta to log validation experiments and evidence against that same offer, and records interactions in Validação → Primeiros clientes as they talk to early customers. An agent summarizing "what have we learned from customer conversations" reads all Primeiros clientes records plus the Oferta validation notes.
4. **Cash monitoring feeding strategic decisions.** The founder updates Caixa → Fluxo de Caixa monthly with revenue/expenses. An agent monitoring runway reads the Fluxo de Caixa file weekly and flags to the founder (outside BusinessOS, e.g. via chat) when runway drops below a threshold, referencing the same file the founder sees in the UI.
5. **Market/problem mapping informing lifestyle design.** The founder maps out Direção → Mapa do Mercado and Mapa de Problemas. When later filling Founder → Estilo de vida, they want to consider whether the market opportunity supports the lifestyle they want — an agent can cross-reference both files and surface tensions (e.g., market requires heavy travel, but lifestyle doc says "no travel") for the founder to resolve manually in the UI.

---

## 4. Information Architecture

Four top-level nav sections, each containing the pages below, in the order specified. Each page is a distinct route. "Oferta" is a single underlying entity (one Markdown file) surfaced in two different page contexts — Direção (definition) and Validação (validation status) — with context-appropriate fields/views over the same record.

### 4.1 Founder

#### Objetivo (Purpose/Goal)
- **Purpose:** Capture the founder's personal mission, vision, and the single metric that defines success for them — the "why" behind the business.
- **Type:** Single-record page.
- **Proposed frontmatter fields:**
  - `mission` (string) — why this business exists, in the founder's words
  - `vision` (string) — long-term picture of success
  - `north_star_metric` (string) — the one number that matters most right now
  - `values` (list of strings) — personal/business operating values
  - `time_horizon` (string) — e.g. "5 years", target date for the vision
  - `updated_at` (date)

#### Estilo de vida (Lifestyle Design)
- **Purpose:** Capture the lifestyle the founder wants the business to enable — constraints and aspirations that should shape strategic decisions (hours, location, income floor, etc.).
- **Type:** Single-record page.
- **Proposed frontmatter fields:**
  - `desired_income_monthly` (number)
  - `desired_work_hours_per_week` (number)
  - `location_preference` (string) — e.g. "remote", "fixed city", "travel"
  - `non_negotiables` (list of strings) — e.g. "no employees", "no weekend work"
  - `energizers` (list of strings) — activities/work types that energize the founder
  - `drainers` (list of strings) — activities/work types to avoid or delegate
  - `updated_at` (date)

### 4.2 Direção (Direction/Strategy)

#### Mapa do Mercado (Market Map)
- **Purpose:** Document the market landscape — segments, size, trends, competitors — that the business operates in.
- **Type:** Collection/list page (cards), one card per market segment or competitor entry, plus an optional single summary section.
- **Proposed frontmatter fields (per card/entry):**
  - `name` (string) — segment or competitor name
  - `type` (enum: `segment` | `competitor` | `trend`)
  - `description` (string)
  - `size_estimate` (string) — TAM/SAM/SOM notes or rough sizing
  - `notes` (string)
  - `source` (string) — where this info came from
  - `updated_at` (date)

#### Mapa de Problemas (Problem Map)
- **Purpose:** Catalog the specific problems the business could solve, so the founder can prioritize which to pursue.
- **Type:** Collection/list page (cards), one card per problem.
- **Proposed frontmatter fields (per card):**
  - `problem_title` (string)
  - `description` (string)
  - `who_has_it` (string) — affected audience
  - `severity` (enum: `low` | `medium` | `high`)
  - `frequency` (string) — how often it occurs
  - `current_alternatives` (string) — how people solve it today
  - `priority_rank` (number)
  - `updated_at` (date)

#### Perfil Ideal de Cliente (Ideal Customer Profile)
- **Purpose:** Define who the business serves in enough detail to guide offer design and marketing.
- **Type:** Single-record page (v1 assumes one primary ICP; structure should not preclude adding more later).
- **Proposed frontmatter fields:**
  - `demographics` (string/object) — role, company size/age/income, etc.
  - `pains` (list of strings)
  - `desires` (list of strings)
  - `where_to_find_them` (list of strings) — channels, communities, platforms
  - `buying_triggers` (list of strings) — what prompts them to seek a solution
  - `objections` (list of strings) — likely hesitations
  - `updated_at` (date)

#### Tese de Valor (Value Thesis)
- **Purpose:** Articulate the core belief about why this business will create and capture value — the strategic bet.
- **Type:** Single-record page.
- **Proposed frontmatter fields:**
  - `belief_statement` (string) — the central thesis in one or two sentences
  - `why_now` (string) — timing rationale
  - `unfair_advantage` (string)
  - `key_assumptions` (list of strings)
  - `risks` (list of strings)
  - `updated_at` (date)

#### Oferta (Offer)
- **Purpose:** Define the concrete product/service offer — what is sold, to whom, at what price, and how it's positioned. This is the shared entity also surfaced in Validação.
- **Type:** Single-record page (with the possibility of multiple offers over time; v1 treats the "current" offer as the primary record).
- **Proposed frontmatter fields:**
  - `offer_name` (string)
  - `promise` (string) — the core value proposition/outcome promised
  - `deliverables` (list of strings)
  - `price` (string/number)
  - `pricing_model` (string) — e.g. "one-time", "subscription", "usage-based"
  - `positioning_statement` (string)
  - `status` (enum: `draft` | `active` | `retired`)
  - `updated_at` (date)

### 4.3 Validação (Validation)

#### Oferta (Offer — validation context)
- **Purpose:** Track validation status of the Offer defined in Direção — experiments run, evidence gathered, and current confidence level — without duplicating the offer definition itself.
- **Type:** Single-record page layered on the same underlying Oferta file (definition fields from Direção shown read-only or linked; validation-specific fields editable here), plus a nested collection of experiments/evidence entries rendered as cards.
- **Proposed additional frontmatter fields:**
  - `validation_status` (enum: `untested` | `testing` | `validated` | `invalidated`)
  - `confidence_level` (enum: `low` | `medium` | `high`)
  - `experiments` (list of objects: `{ name, hypothesis, method, result, date }`)
  - `evidence_notes` (string)
  - `updated_at` (date)

#### Primeiros clientes (First Customers)
- **Purpose:** Log the earliest real customers/prospects — who they are, what was learned from them, and their status — to ground validation in real interactions.
- **Type:** Collection/list page (cards), one card per customer/prospect.
- **Proposed frontmatter fields (per card):**
  - `customer_name` (string)
  - `contact_info` (string)
  - `status` (enum: `prospect` | `talked_to` | `trial` | `paying` | `churned`)
  - `key_quote` (string) — a notable thing they said
  - `pains_confirmed` (list of strings) — links back to Mapa de Problemas / ICP pains
  - `next_step` (string)
  - `last_contact_date` (date)
  - `updated_at` (date)

### 4.4 Caixa (Cash)

#### Fluxo de Caixa (Cash Flow)
- **Purpose:** Track the business's basic financial health — money in, money out, and runway — at a glance.
- **Type:** Collection/list page (cards, one per month/period) plus a summary of current-state fields.
- **Proposed frontmatter fields (per period entry):**
  - `period` (string, e.g. "2026-07")
  - `monthly_revenue` (number)
  - `monthly_expenses` (number)
  - `net_cash_flow` (number, can be derived)
  - `cash_balance` (number)
  - `runway_months` (number, can be derived)
  - `notes` (string)
  - `updated_at` (date)

#### ERP
- **Purpose:** Lightweight system-of-record for the tools, transactions, or operational line items the founder uses to run the business day to day (until/unless a real ERP/Supabase-backed system replaces it).
- **Type:** Collection/list page (cards), one per transaction/tool/vendor entry.
- **Proposed frontmatter fields (per card):**
  - `entry_name` (string) — tool, vendor, or transaction description
  - `type` (enum: `subscription` | `one_time_expense` | `revenue_source` | `tool`)
  - `amount` (number)
  - `frequency` (string) — e.g. "monthly", "one-time", "annual"
  - `category` (string)
  - `status` (enum: `active` | `cancelled` | `pending`)
  - `notes` (string)
  - `updated_at` (date)

### Summary table

| Section | Page | Type | Shared entity? |
|---|---|---|---|
| Founder | Objetivo | Single-record | — |
| Founder | Estilo de vida | Single-record | — |
| Direção | Mapa do Mercado | Collection (cards) | — |
| Direção | Mapa de Problemas | Collection (cards) | — |
| Direção | Perfil Ideal de Cliente | Single-record | — |
| Direção | Tese de Valor | Single-record | — |
| Direção | Oferta | Single-record | Yes — shared with Validação → Oferta |
| Validação | Oferta | Single-record + nested collection | Yes — shared with Direção → Oferta |
| Validação | Primeiros clientes | Collection (cards) | — |
| Caixa | Fluxo de Caixa | Collection (cards) | — |
| Caixa | ERP | Collection (cards) | — |

---

## 5. Functional Requirements

1. Every field defined in Section 4 for every page must be editable through the UI via appropriate form controls (text, textarea, number, select/enum, date, tag/list input).
2. Saving a page's edits in the UI must write the corresponding Markdown file with updated YAML frontmatter to disk, preserving any body content (free-text notes) below the frontmatter block.
3. Every BusinessOS content file must be a plain Markdown file with YAML frontmatter, stored in a predictable, documented folder structure (mirroring the section/page hierarchy) so that external AI agents/skills can locate, read, and write files without going through the application.
4. The application must treat the filesystem as the single source of truth: if a file is edited outside the UI (e.g., by an agent or by hand), the UI must load and display the current on-disk state on next navigation/refresh, with no stale cached state overwriting external edits.
5. Frontmatter field names, types, and enum values for each page must be documented (this PRD, and/or a generated schema reference) so agents can reliably read and write valid data without inspecting UI code.
6. Collection/list pages must render their entries as cards, not tables.
7. Every collection/list page must offer a grid/list view toggle, switchable by the user at any time.
8. The user's grid/list preference must persist (per page or globally — implementer's choice, but must survive a page reload/session).
9. The sidebar navigation must display the 4 top-level sections (Founder, Direção, Validação, Caixa) and, nested under each, its pages, in the order defined in Section 4.
10. Sidebar nav items must show a hover background state, and must indicate the currently active page.
11. A dashboard/home view must exist as the app's landing page, showing a completion-status overview per section (e.g., "3 of 11 pages started", or per-section progress indicators) with links into each page.
12. The dashboard must surface at least: overall completion percentage, per-section status, and a way to jump directly to any of the 11 pages.
13. Single-record pages must clearly indicate an "empty/unfilled" state versus a "filled" state (so the founder and dashboard can distinguish "not started" from "in progress" from "complete").
14. The shared Oferta entity must be editable from both Direção → Oferta and Validação → Oferta contexts without creating divergent copies of the definition fields; validation-specific fields must be additive to, not a fork of, the offer definition.
15. Card components must display enough summary information (title + 1-2 key fields) to be scannable without opening the full record, in both grid and list layouts.

---

## 6. Non-Functional Requirements

- **Performance:** Pages should load and render within roughly 1 second on a local/dev environment, given content volumes typical of a single founder's business (dozens, not thousands, of cards per collection).
- **Authentication:** None required for v1. BusinessOS v1 is single-user and assumed to run locally or in a private, founder-only deployment. No login, no user accounts, no permissions model.
- **Data storage:** All content is stored as Markdown files with YAML frontmatter on the filesystem. No database is used in v1 (Supabase or similar is explicitly deferred to a later version).
- **Data integrity:** Writes to Markdown files must not corrupt existing frontmatter or body content; malformed frontmatter on read should fail gracefully (surface an error in the UI) rather than crash the app or silently drop data.
- **Accessibility:** Basic accessibility should be respected — sufficient color contrast within the black-and-white palette, keyboard-navigable forms and nav, semantic HTML, visible focus states.
- **Responsiveness:** The UI must be usable on desktop and tablet widths at minimum. Mobile phone support is not required for v1 but should not be actively broken.
- **Portability:** Because content lives in plain Markdown files, the founder's data must remain fully readable/editable with any standard text editor even without BusinessOS running.

---

## 7. Out of Scope for v1

- Multi-user accounts, roles, or permissions.
- Authentication/login of any kind.
- Live database integration (Supabase or otherwise) — files on disk only.
- Billing, payments, or subscription management for BusinessOS itself.
- Native mobile apps (iOS/Android).
- Real-time multi-device sync or conflict resolution beyond "last write wins" on the filesystem.
- The AI agents/skills themselves (their prompts, orchestration, scheduling) — BusinessOS provides the data layer they operate on, not the agents.
- Versioning/history UI for past edits (e.g., no built-in diff/revision viewer, though the file-based storage is compatible with external version control).
- Search across all content (a global search may be a fast-follow but is not required for v1).
- Notifications, reminders, or alerting (e.g., low-runway alerts) — these are agent-side concerns, not BusinessOS UI features, in v1.
- Import/export tooling beyond the raw Markdown files themselves.

---

## 8. Open Questions

1. **Multiple offers over time:** Should Oferta ever support more than one concurrent offer (e.g., versioned or historical offers), or is v1 strictly "one current offer" with history handled informally (e.g., via git on the Markdown files)?
2. **ICP cardinality:** Perfil Ideal de Cliente is specified as a single-record page, but many founders eventually track multiple ICPs/segments. Should this be a collection from the start, or is single-record intentional for v1 simplicity?
3. **Cross-page linking:** Several pages conceptually reference each other (e.g., Primeiros clientes → pains_confirmed referencing Mapa de Problemas or ICP pains). Should these be modeled as structured references (IDs/slugs) in frontmatter, or left as free text for now?
4. **File/folder naming convention:** What exact folder and filename scheme should be used for the content files (e.g., `/content/founder/objetivo.md` vs. `/content/direcao/oferta.md` plus a collection folder like `/content/direcao/mapa-de-mercado/*.md`)? This PRD assumes a hierarchy mirroring the IA but leaves the literal scheme to the technical spec.
5. **Dashboard completion definition:** What counts as a page being "complete" — all fields filled, or just any content present? This affects how the dashboard's completion percentage is computed.
6. **Shared Oferta file mechanics:** Should Validação → Oferta's validation fields live in the same frontmatter block as the Direção → Oferta definition fields (one file, more fields), or in a separate linked file? This PRD assumes one shared file for simplicity, but it affects how agents should read/write the entity.
7. **Language:** The sitemap and section names are in Portuguese while this PRD is in English. Should the shipped UI (labels, field names) be Portuguese, English, or configurable? This affects both UI copy and possibly frontmatter key naming conventions.
8. **Body content vs. frontmatter:** For pages with a `notes`-style free-text field, should long-form notes live in the frontmatter as a string field, or in the Markdown body below the frontmatter (more natural for long text, but less structured for agents to target)?
