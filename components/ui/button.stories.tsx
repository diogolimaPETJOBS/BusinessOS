import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Menu, Plus, Settings } from "lucide-react"

import { Button } from "./button"

/**
 * Pill-shaped action button. `default` is the solid black pill used for
 * primary actions (e.g. "+ New scenario"), `outline` is the white
 * bordered pill/circle (e.g. a settings-gear icon button), and `size:
 * "icon"` renders a perfect circle for icon-only buttons (hamburger menu,
 * settings gear).
 */
const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "padded",
  },
  args: {
    children: "Button",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
      ],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon"],
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Solid black pill — the primary "+ New scenario" style action. */
export const Default: Story = {
  args: {
    variant: "default",
    children: (
      <>
        <Plus /> New scenario
      </>
    ),
  },
}

/** White bg, visible border, pill-shaped — the settings-gear button style. */
export const Outline: Story = {
  args: {
    variant: "outline",
  },
}

/** Every variant at the default size, side by side. */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}

/** Every size at the default variant, plus the circular icon size. */
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Menu">
        <Menu />
      </Button>
    </div>
  ),
}

/**
 * Reference-style header cluster: circular hamburger icon button (black),
 * circular settings icon button (white/outline), and the "+ New scenario"
 * pill, all together.
 */
export const IconButtonCluster: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="icon" aria-label="Menu">
        <Menu />
      </Button>
      <Button variant="outline" size="icon" aria-label="Settings">
        <Settings />
      </Button>
      <Button>
        <Plus /> New scenario
      </Button>
    </div>
  ),
}

/** Disabled state across the primary variants. */
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default" disabled>
        Default
      </Button>
      <Button variant="outline" disabled>
        Outline
      </Button>
      <Button variant="secondary" disabled>
        Secondary
      </Button>
    </div>
  ),
}
