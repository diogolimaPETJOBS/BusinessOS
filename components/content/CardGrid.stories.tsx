import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { CardGrid } from "./CardGrid"
import { EntityCard } from "./EntityCard"

type MockEntity = {
  title: string
  snippet?: string
  metadata?: { label: string; value: string }[]
}

/** Small inline fixtures — deterministic, not read from /content. */
const MOCK_ENTITIES: MockEntity[] = [
  {
    title: "Acme Corp",
    snippet: "Primeira reunião de descoberta feita a 3 Jul, follow-up agendado.",
    metadata: [
      { label: "Estado", value: "Ativo" },
      { label: "Atualizado", value: "10 Jul 2026" },
    ],
  },
  {
    title: "Northwind Traders",
    snippet: "Proposta enviada, a aguardar resposta do decisor.",
    metadata: [{ label: "Estado", value: "Proposta enviada" }],
  },
  {
    title: "Globex",
    snippet: "Cliente perdeu interesse após demo — sem orçamento este trimestre.",
    metadata: [
      { label: "Estado", value: "Perdido" },
      { label: "Atualizado", value: "2 Jun 2026" },
    ],
  },
  {
    title: "Initech",
    snippet: "Onboarding em curso, primeira fatura emitida.",
    metadata: [
      { label: "Estado", value: "Cliente" },
      { label: "MRR", value: "€450" },
    ],
  },
  {
    title: "Umbrella Consulting",
  },
  {
    title: "Soylent Ventures",
    snippet: "Interesse em contrato anual, a validar orçamento interno.",
    metadata: [{ label: "Estado", value: "Em negociação" }],
  },
]

/**
 * Responsive grid layout container for `EntityCard`s, used on collection
 * pages. Populated with mock entities to check spacing and wrapping across
 * breakpoints (1 col mobile, 2 cols sm, 3 cols lg).
 */
const meta = {
  title: "Content/CardGrid",
  component: CardGrid,
  parameters: {
    layout: "padded",
  },
  // `render` supplies the actual children below; this satisfies CardGrid's
  // required `children` prop at the type level.
  args: {
    children: null,
  },
} satisfies Meta<typeof CardGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <CardGrid>
      {MOCK_ENTITIES.map((entity) => (
        <EntityCard key={entity.title} {...entity} layout="grid" />
      ))}
    </CardGrid>
  ),
}

/** Fewer cards (3) — grid shouldn't stretch/awkwardly center remaining columns. */
export const FewItems: Story = {
  render: () => (
    <CardGrid>
      {MOCK_ENTITIES.slice(0, 3).map((entity) => (
        <EntityCard key={entity.title} {...entity} layout="grid" />
      ))}
    </CardGrid>
  ),
}
