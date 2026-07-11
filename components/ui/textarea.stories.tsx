import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Textarea } from "./textarea"

/**
 * Multi-line text input, styled consistently with `Input`: `rounded-xl`,
 * borderless (`border-transparent`) `bg-muted` fill with a focus-visible
 * ring.
 */
const meta = {
  title: "UI/Textarea",
  component: Textarea,
  parameters: {
    layout: "padded",
  },
  args: {
    placeholder: "Write a description…",
  },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

/** Default empty textarea with a placeholder. */
export const Default: Story = {
  args: {},
}

/** Pre-filled with multi-line content. */
export const WithContent: Story = {
  args: {
    defaultValue:
      "Founders early-stage SaaS, 2-10 employees, struggling to find product-market fit within 6 months of launch.",
  },
}
