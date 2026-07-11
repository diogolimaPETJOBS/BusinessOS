import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ViewToggle } from "./ViewToggle"

/**
 * Grid/list switch built on `ui/toggle-group`. Normally uncontrolled (reads
 * & writes `localStorage["bos:view:{routeSegment}"]`), but also accepts a
 * controlled `value` so these stories can pin a specific selected state
 * deterministically instead of depending on stored browser state.
 */
const meta = {
  title: "Content/ViewToggle",
  component: ViewToggle,
  parameters: {
    layout: "centered",
  },
  args: {
    routeSegment: "storybook-demo",
  },
} satisfies Meta<typeof ViewToggle>

export default meta
type Story = StoryObj<typeof meta>

/** Grid view selected — the default mode when nothing is stored yet. */
export const GridSelected: Story = {
  args: {
    value: "grid",
  },
}

/** List view selected. */
export const ListSelected: Story = {
  args: {
    value: "list",
  },
}
