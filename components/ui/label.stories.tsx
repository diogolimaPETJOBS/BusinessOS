import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Input } from "./input"
import { Label } from "./label"

/** Form field label, paired here with an `Input` to show typical usage. */
const meta = {
  title: "UI/Label",
  component: Label,
  parameters: {
    layout: "padded",
  },
  args: {
    children: "Nome",
  },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

/** Standalone label text. */
export const Default: Story = {
  args: {},
}

/** Label paired with an `Input`, associated via `htmlFor`/`id`. */
export const PairedWithInput: Story = {
  render: (args) => (
    <div className="grid w-[320px] gap-1.5">
      <Label {...args} htmlFor="name" />
      <Input id="name" placeholder="Perfil Ideal de Cliente" />
    </div>
  ),
}
