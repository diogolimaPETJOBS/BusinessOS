import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Badge } from "./badge"

/**
 * Rounded-full pill badge. `default` is the solid dark stat-pill (e.g.
 * "72% Used", "87%") that overlays cards/charts; the `soft-*` variants are
 * pale pastel status tags for lighter-weight use elsewhere in the app.
 */
const meta = {
  title: "UI/Badge",
  component: Badge,
  parameters: {
    layout: "padded",
  },
  args: {
    children: "Badge",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "destructive",
        "outline",
        "soft-rose",
        "soft-indigo",
        "soft-sky",
        "soft-amber",
      ],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Solid dark pill with bold white text — the "72% Used" stat-callout style. */
export const Default: Story = {
  args: {
    variant: "default",
    children: "72% Used",
  },
}

/** Every variant side by side, including the new pastel `soft-*` tags. */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="soft-rose">Soft rose</Badge>
      <Badge variant="soft-indigo">Soft indigo</Badge>
      <Badge variant="soft-sky">Soft sky</Badge>
      <Badge variant="soft-amber">Soft amber</Badge>
    </div>
  ),
}

/** Stat-pill badges as they'd overlay a card or chart bar in the reference design. */
export const StatCallouts: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>72% Used</Badge>
      <Badge>87%</Badge>
      <Badge>32% Used</Badge>
    </div>
  ),
}
