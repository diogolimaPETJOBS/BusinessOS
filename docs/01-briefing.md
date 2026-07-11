# BusinessOS — Project Briefing

## Vision

BusinessOS is the operating intelligence layer for a business — a single place where a founder records the core truths of their company (purpose, market, customer, offer, cash) and where AI agents read and act on that same information to help run and grow the business. It is not a wiki that AI happens to summarize; it is a shared workspace where humans and AI agents read and write the same source of truth, so decisions get made with full context and the record stays current as a byproduct of doing the work.

## Problem statement

Founders starting from zero rarely have a coherent, living record of the decisions that define their business. Strategy lives in scattered notes, half-finished spreadsheets, and the founder's head. AI tools can help think through these decisions, but they operate stateless and disconnected from any durable record — insights evaporate after the chat ends. BusinessOS solves both problems at once: it gives the founder a structured place to capture and revisit core business decisions, and it gives AI agents a persistent, structured context to reason over and update.

## Target user

A solo or very early-stage founder — someone starting a business "from zero" (per the founder's own framing) — who needs to define direction, validate it, and manage cash, without the overhead of enterprise tooling, multiple team members, or complex permissioning. This is explicitly a single-operator tool for the earliest stage of a business, not a scaled or multi-team product.

## Core concept: a shared source of truth for human and AI

The defining idea of BusinessOS is that the founder's interface and the AI agents' context are backed by the same files. When the founder edits a field in the UI, that write lands in a Markdown file; when an AI agent needs context to reason or act, it reads (and can write) the same file. Content is structured as Markdown with YAML frontmatter specifically because it is simultaneously human-editable, human-readable, and trivially parseable by AI agents — no translation layer or sync step between "what the founder sees" and "what the AI knows." This makes BusinessOS AI-native by construction: agents and skills aren't bolted onto a static wiki, they operate on the same substrate the founder does.

## Information architecture overview

Four top-level sections. (This is a high-level map only — the full field-level structure belongs in the PRD.)

1. **Founder**
   - *Objetivo* — the founder's underlying purpose or goal for the business.
   - *Estilo de vida* — the lifestyle the business is meant to support; a design constraint on every other decision.
2. **Direção** (Direction/Strategy)
   - *Mapa do Mercado* — the market landscape the business operates in.
   - *Mapa de Problemas* — the problems worth solving, mapped out.
   - *Perfil Ideal de Cliente* — the ideal customer profile.
   - *Tese de Valor* — the value thesis: why this business should win.
   - *Oferta* — the offer as defined/designed.
3. **Validação** (Validation)
   - *Oferta* — the offer as tested in the market (see open question below).
   - *Primeiros clientes* — first customers and what's being learned from them.
4. **Caixa** (Cash)
   - *Fluxo de Caixa* — cash flow tracking.
   - *ERP* — broader operational/financial record-keeping.

## Design principles

- Minimalist, black-and-white visual language.
- Inter as the typeface.
- Rounded corners throughout.
- Sidebar navigation items get a hover background for clear affordance.
- Content is presented as **cards**, not tables, with a user-selectable **grid or list** layout toggle.
- Built on shadcn/ui components, developed and catalogued in Storybook.

## Technical direction (high level)

- **Frontend:** Next.js web app.
- **Components:** shadcn/ui, managed and documented via Storybook.
- **Content storage:** Markdown files with YAML frontmatter — no database yet. This is the mechanism that lets both the UI and AI agents read/write the same source of truth.
- **Future backing store:** Supabase is the intended destination once a database is needed; not part of the current build.

Full technical decisions (routing, agent/skill architecture, file layout conventions, sync behavior) belong in a separate technical specification document.

## Open questions / assumptions

- **Duplicate "Oferta" entry.** "Oferta" appears both under Direção and under Validação. Working assumption: this is the same underlying entity (one offer record), viewed and edited from two different contexts — Direção captures the offer's *definition* (what it is, why it works), while Validação captures the *validation results* (what's been tested and learned about it) — rather than two independent offers. This needs explicit product-level resolution (single record with two views vs. two distinct artifacts) in the PRD.
- How agents/skills are scoped to sections (e.g. does a "market research" agent only touch Direção, or can any agent read/write anywhere) is undefined and needs PRD-level design.
- Versioning/history of edits (human or AI-driven) to the Markdown files is not yet defined.

## Out of scope for v1

- Multi-user or team accounts — this is a single-founder tool.
- Real authentication/authorization system.
- A live database — Supabase integration is deferred until genuinely needed.
- Real-time collaboration or concurrent-edit conflict resolution.
- Mobile-native apps.
