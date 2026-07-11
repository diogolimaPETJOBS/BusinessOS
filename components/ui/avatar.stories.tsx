import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Music2, Send, Ghost, Play } from "lucide-react"

import { Avatar } from "./avatar"

/**
 * Circular icon/initials chip. Pastel `variant`s (`rose`, `indigo`, `sky`,
 * `amber`) hold small brand/feature icons (e.g. a social-platform icon on a
 * soft background); `dark` is the solid black chip used for
 * high-contrast icons (e.g. Discord); `default` is a neutral muted chip.
 */
const meta = {
  title: "UI/Avatar",
  component: Avatar,
  parameters: {
    layout: "padded",
  },
  args: {
    children: <Send />,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "rose", "indigo", "sky", "amber", "dark"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

/** Default neutral muted chip. */
export const Default: Story = {
  args: {},
}

/** Every color variant at the default size, side by side. */
export const AllColors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar variant="default">
        <Send />
      </Avatar>
      <Avatar variant="rose">
        <Music2 />
      </Avatar>
      <Avatar variant="indigo">
        <Send />
      </Avatar>
      <Avatar variant="sky">
        <Play />
      </Avatar>
      <Avatar variant="amber">
        <Play />
      </Avatar>
      <Avatar variant="dark">
        <Ghost />
      </Avatar>
    </div>
  ),
}

/** Every size, at the `dark` variant. */
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar variant="dark" size="sm">
        <Ghost />
      </Avatar>
      <Avatar variant="dark" size="md">
        <Ghost />
      </Avatar>
      <Avatar variant="dark" size="lg">
        <Ghost />
      </Avatar>
    </div>
  ),
}

/** Short initials text instead of an icon. */
export const WithInitials: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar variant="default">AB</Avatar>
      <Avatar variant="rose">CD</Avatar>
      <Avatar variant="dark">EF</Avatar>
    </div>
  ),
}

/** Overlapping avatar-group cluster, e.g. "Used 1066" social proof. */
export const OverlappingGroup: Story = {
  render: () => (
    <div className="flex items-center">
      <Avatar variant="rose" size="sm" className="ring-2 ring-card">
        <Send />
      </Avatar>
      <Avatar
        variant="indigo"
        size="sm"
        className="-ml-2 ring-2 ring-card"
      >
        <Music2 />
      </Avatar>
      <Avatar variant="dark" size="sm" className="-ml-2 ring-2 ring-card">
        <Ghost />
      </Avatar>
    </div>
  ),
}
