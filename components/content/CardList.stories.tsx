import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { CardList } from "./CardList"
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
]

/**
 * Vertical list/row layout container for `EntityCard`s — denser than
 * `CardGrid`, one row per entity, alternate view for collection pages.
 * Populated with mock entities to check row spacing and per-row
 * truncation.
 */
const meta = {
  title: "Content/CardList",
  component: CardList,
  parameters: {
    layout: "padded",
  },
  // `render` supplies the actual children below; this satisfies CardList's
  // required `children` prop at the type level.
  args: {
    children: null,
  },
} satisfies Meta<typeof CardList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <CardList>
      {MOCK_ENTITIES.map((entity) => (
        <EntityCard key={entity.title} {...entity} layout="list" />
      ))}
    </CardList>
  ),
}

/** Single row — confirms list layout doesn't rely on siblings for spacing. */
export const SingleItem: Story = {
  render: () => (
    <CardList>
      <EntityCard {...MOCK_ENTITIES[0]} layout="list" />
    </CardList>
  ),
}
