import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs"

/**
 * Segmented pill tab control built on `@radix-ui/react-tabs`. The list
 * renders as a rounded-full "capsule" (`bg-muted`) and the active segment
 * becomes a solid black rounded-full pill (`bg-primary`) with bold white
 * text — matching the "Organization | Teams | Users" control from the
 * reference design.
 */
const meta = {
  title: "UI/Tabs",
  component: Tabs,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

/** Reproduces the "Organization | Teams | Users" segmented control, with the first tab active and content switching between panels. */
export const OrganizationTeamsUsers: Story = {
  render: () => (
    <Tabs defaultValue="organization" className="w-[360px]">
      <TabsList>
        <TabsTrigger value="organization">Organization</TabsTrigger>
        <TabsTrigger value="teams">Teams</TabsTrigger>
        <TabsTrigger value="users">Users</TabsTrigger>
      </TabsList>
      <TabsContent value="organization" className="p-4 text-sm text-muted-foreground">
        Organization-level settings and details.
      </TabsContent>
      <TabsContent value="teams" className="p-4 text-sm text-muted-foreground">
        Manage teams and their members.
      </TabsContent>
      <TabsContent value="users" className="p-4 text-sm text-muted-foreground">
        Browse and manage individual users.
      </TabsContent>
    </Tabs>
  ),
}

/** Segmented control with counts, e.g. "All 1273 | Public 873 | Private 742". */
export const WithCounts: Story = {
  render: () => (
    <Tabs defaultValue="public" className="w-[360px]">
      <TabsList>
        <TabsTrigger value="all">All 1273</TabsTrigger>
        <TabsTrigger value="public">Public 873</TabsTrigger>
        <TabsTrigger value="private">Private 742</TabsTrigger>
      </TabsList>
      <TabsContent value="all" className="p-4 text-sm text-muted-foreground">
        Showing all items.
      </TabsContent>
      <TabsContent value="public" className="p-4 text-sm text-muted-foreground">
        Showing public items.
      </TabsContent>
      <TabsContent value="private" className="p-4 text-sm text-muted-foreground">
        Showing private items.
      </TabsContent>
    </Tabs>
  ),
}
