import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { EntityCard } from "./EntityCard"

/**
 * `EntityCard` renders one entity (single-record or collection item):
 * title, 1-2 key metadata fields, and an optional body snippet. It's the
 * base building block for both `CardGrid` and `CardList`.
 */
const meta = {
  title: "Content/EntityCard",
  component: EntityCard,
  parameters: {
    layout: "padded",
  },
  args: {
    title: "Perfil Ideal de Cliente",
    snippet:
      "Founders early-stage SaaS, 2-10 employees, struggling to find product-market fit within 6 months of launch.",
    metadata: [
      { label: "Atualizado", value: "10 Jul 2026" },
      { label: "Estado", value: "Em progresso" },
    ],
    layout: "grid",
  },
  argTypes: {
    layout: {
      control: "radio",
      options: ["grid", "list"],
    },
  },
} satisfies Meta<typeof EntityCard>

export default meta
type Story = StoryObj<typeof meta>

/** Default grid-layout card with a title, snippet, and two metadata fields. */
export const Default: Story = {
  args: {},
}

/**
 * Title text long enough to test truncation (grid: `truncate` on the
 * heading) and wrapping/line-clamping of the snippet underneath it.
 */
export const WithLongTitle: Story = {
  args: {
    title:
      "Mapa de Problemas Detalhado do Segmento de Fundadores de SaaS em Fase Inicial de Validação de Mercado",
    snippet:
      "Este documento consolida os principais problemas identificados junto de fundadores early-stage durante o processo de validação de mercado, incluindo entrevistas, pesquisas e observação direta de comportamento ao longo de várias semanas de descoberta.",
  },
}

/**
 * Near-`EmptyState` edge case: no snippet and no metadata, only a title.
 * Confirms the card doesn't render empty gaps/dangling separators when
 * those optional fields are absent.
 */
export const WithMissingFields: Story = {
  args: {
    title: "Tese de Valor",
    snippet: undefined,
    metadata: undefined,
  },
}

/** Denser row layout used inside `CardList`. */
export const ListLayout: Story = {
  args: {
    layout: "list",
  },
}

/** Whole card is a link (as used on collection pages) — hover/focus states are interactive. */
export const AsLink: Story = {
  args: {
    href: "/direcao/perfil-ideal-de-cliente",
  },
}
