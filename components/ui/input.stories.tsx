import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Input } from "./input"

/**
 * Text input styled as a soft, muted-filled surface — `rounded-xl`,
 * borderless (`border-transparent`), relying on the `bg-muted` fill with a
 * focus-visible ring as the primary interactive cue.
 */
const meta = {
  title: "UI/Input",
  component: Input,
  parameters: {
    layout: "padded",
  },
  args: {
    placeholder: "Enter a value…",
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** Default empty input with a placeholder. */
export const Default: Story = {
  args: {},
}

/** Input pre-filled with a placeholder-hinted value. */
export const WithPlaceholder: Story = {
  args: {
    placeholder: "e.g. Perfil Ideal de Cliente",
  },
}

/** Disabled state — reduced opacity, not interactive. */
export const Disabled: Story = {
  args: {
    disabled: true,
    value: "Read-only value",
  },
}
