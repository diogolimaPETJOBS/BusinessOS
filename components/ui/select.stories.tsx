import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"

/**
 * Dropdown select styled to match `Input`'s soft, borderless `bg-muted`
 * treatment, with a `rounded-xl` panel for the open dropdown content.
 */
const meta = {
  title: "UI/Select",
  component: Select,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

/** Working dropdown with a handful of options. */
export const Default: Story = {
  render: () => (
    <Select defaultValue="in-progress">
      <SelectTrigger className="w-[240px]">
        <SelectValue placeholder="Select a status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="not-started">Not started</SelectItem>
        <SelectItem value="in-progress">In progress</SelectItem>
        <SelectItem value="in-review">In review</SelectItem>
        <SelectItem value="done">Done</SelectItem>
      </SelectContent>
    </Select>
  ),
}

/** No value selected yet — shows the placeholder. */
export const Placeholder: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[240px]">
        <SelectValue placeholder="Select a status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="not-started">Not started</SelectItem>
        <SelectItem value="in-progress">In progress</SelectItem>
        <SelectItem value="in-review">In review</SelectItem>
        <SelectItem value="done">Done</SelectItem>
      </SelectContent>
    </Select>
  ),
}
