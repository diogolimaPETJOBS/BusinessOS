import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { RefreshCw, Zap } from "lucide-react"

import { Badge } from "./badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card"
import { Progress } from "./progress"

/**
 * White, generously-rounded surface that floats on the app's sage-tinted
 * page background — definition comes from `shadow-sm`, not a heavy border.
 * Sub-component names/props (`CardHeader`, `CardTitle`, `CardDescription`,
 * `CardContent`, `CardFooter`) are unchanged; this is a visual restyle only.
 */
const meta = {
  title: "UI/Card",
  component: Card,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

/** Plain content card: header, description, and a body snippet. */
export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Perfil Ideal de Cliente</CardTitle>
        <CardDescription>Atualizado 10 Jul 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Founders early-stage SaaS, 2-10 employees, struggling to find
          product-market fit within 6 months of launch.
        </p>
      </CardContent>
    </Card>
  ),
}

/**
 * Reference "Operations" stat card: a colored square icon chip, a dark
 * "% Used" pill badge, a big bold number with a muted suffix, and the
 * segmented `Progress` meter underneath.
 */
export const StatCard: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-soft">
            <Zap className="size-4" />
          </div>
          <CardTitle className="text-sm">Operations</CardTitle>
        </div>
        <Badge className="rounded-full">72% Used</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-3xl font-bold">
          780{" "}
          <span className="text-base font-normal text-muted-foreground">
            / 1 000
          </span>
        </p>
        <Progress value={72} color="indigo" />
      </CardContent>
    </Card>
  ),
}

/** Two stat cards stacked, mirroring the "My Organization" screen. */
export const StatCardGroup: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-soft">
              <Zap className="size-4" />
            </div>
            <CardTitle className="text-sm">Operations</CardTitle>
          </div>
          <Badge className="rounded-full">72% Used</Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-3xl font-bold">
            780{" "}
            <span className="text-base font-normal text-muted-foreground">
              / 1 000
            </span>
          </p>
          <Progress value={72} color="indigo" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-soft">
              <RefreshCw className="size-4" />
            </div>
            <CardTitle className="text-sm">Data transfer</CardTitle>
          </div>
          <Badge className="rounded-full">32% Used</Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-3xl font-bold">
            163{" "}
            <span className="text-base font-normal text-muted-foreground">
              / 512.0 MB
            </span>
          </p>
          <Progress value={32} color="sky" />
        </CardContent>
      </Card>
    </div>
  ),
}
