import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Skeleton } from "./skeleton"

/**
 * Pulsing loading placeholder (`bg-primary/10`). Ships with a base
 * `rounded-md` radius but takes `className`, so call sites can override it
 * to `rounded-full` for circular avatar placeholders or `rounded-xl` for
 * larger card-shaped blocks.
 */
const meta = {
  title: "UI/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

/** Default block skeleton, e.g. a placeholder line of text. */
export const Default: Story = {
  render: () => <Skeleton className="h-4 w-[250px]" />,
}

/** Circular skeleton for an avatar placeholder (`rounded-full` override). */
export const Circular: Story = {
  render: () => <Skeleton className="size-10 rounded-full" />,
}

/** Larger rounded-xl block, e.g. a card placeholder. */
export const CardBlock: Story = {
  render: () => <Skeleton className="h-24 w-[300px] rounded-xl" />,
}

/** Typical card-loading composition: avatar + a couple of text lines. */
export const CardComposition: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-4 w-[150px]" />
      </div>
    </div>
  ),
}
