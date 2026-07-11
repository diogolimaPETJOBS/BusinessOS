import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Separator } from "./separator"

/**
 * Thin 1px hairline divider (`bg-border`). Used between sidebar sections,
 * list rows, and other places that need a quiet horizontal/vertical rule
 * rather than a heavier bordered container.
 */
const meta = {
  title: "UI/Separator",
  component: Separator,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

/** Default horizontal rule between two blocks of text. */
export const Horizontal: Story = {
  render: () => (
    <div className="w-[300px]">
      <div className="text-sm">Section one</div>
      <Separator className="my-4" />
      <div className="text-sm">Section two</div>
    </div>
  ),
}

/** Vertical rule between two inline items, e.g. a toolbar. */
export const Vertical: Story = {
  render: () => (
    <div className="flex h-8 items-center gap-4">
      <span className="text-sm">Item one</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Item two</span>
    </div>
  ),
}
