import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Progress } from "./progress"

/**
 * Segmented usage meter — a row of discrete pill cells (not one smooth
 * bar). Filled cells are solid `color`; remaining cells are hollow with a
 * dashed outline, representing unused capacity.
 */
const meta = {
  title: "UI/Progress",
  component: Progress,
  parameters: {
    layout: "padded",
  },
  args: {
    value: 72,
    max: 100,
    segments: 10,
    color: "primary",
  },
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "rose", "indigo", "sky", "amber"],
    },
  },
  render: (args) => (
    <div className="w-72">
      <Progress {...args} />
    </div>
  ),
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

/** Default primary (near-black) fill at 72%. */
export const Default: Story = {
  args: {},
}

/** Indigo fill — the "Operations" stat card. */
export const Indigo: Story = {
  args: {
    value: 72,
    color: "indigo",
  },
}

/** Sky fill — the "Data transfer" stat card. */
export const Sky: Story = {
  args: {
    value: 32,
    color: "sky",
  },
}

/** Every color variant, side by side, at the same fill level. */
export const AllColors: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <Progress value={72} color="primary" />
      <Progress value={72} color="rose" />
      <Progress value={72} color="indigo" />
      <Progress value={72} color="sky" />
      <Progress value={72} color="amber" />
    </div>
  ),
}

/** Fill levels from empty to full, in 25% steps. */
export const FillLevels: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <Progress value={0} color="indigo" />
      <Progress value={25} color="indigo" />
      <Progress value={50} color="indigo" />
      <Progress value={75} color="indigo" />
      <Progress value={100} color="indigo" />
    </div>
  ),
}

/** Fewer segments (5) for a chunkier meter. */
export const FewerSegments: Story = {
  args: {
    value: 60,
    segments: 5,
    color: "amber",
  },
}
