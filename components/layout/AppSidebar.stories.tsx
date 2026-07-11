import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "./AppSidebar"

/**
 * Left nav, grouped by the 4 top-level sections, with hover background
 * state on items and active-route highlighting (`usePathname` from
 * `next/navigation`).
 *
 * `AppSidebar` reads the current path directly via `usePathname()` and has
 * no prop override for it, so route state is mocked at the Storybook
 * framework level: `@storybook/nextjs-vite` intercepts `next/navigation`
 * and lets `parameters.nextjs.navigation.pathname` (plus the global
 * `parameters.nextjs.appDirectory = true` set in `.storybook/preview.tsx`)
 * drive what `usePathname()` returns inside the story, matching how the
 * component behaves in the real App Router.
 *
 * `Sidebar` (the underlying `ui/sidebar` primitive) also requires a
 * `SidebarProvider` ancestor for its open/collapsed context, same as
 * `AppShell` provides in the real app — each story supplies that directly.
 */
const meta = {
  title: "Layout/AppSidebar",
  component: AppSidebar,
  parameters: {
    layout: "fullscreen",
    nextjs: {
      appDirectory: true,
    },
  },
  decorators: [
    (Story) => (
      <SidebarProvider>
        <div className="min-h-svh">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
} satisfies Meta<typeof AppSidebar>

export default meta
type Story = StoryObj<typeof meta>

/** No route matches any nav item — nothing highlighted as active. */
export const Default: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/",
      },
    },
  },
}

/**
 * Current route matches "Perfil Ideal de Cliente" under Direção — that
 * item (and only that one) should render with the active state.
 */
export const ActiveRoute: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/direcao/perfil-ideal-de-cliente",
      },
    },
  },
}

/**
 * Active-state check for a nested/child path under a nav item's href
 * (`startsWith` match) — "Primeiros clientes" should still highlight when
 * viewing a specific client record underneath it.
 */
export const ActiveNestedRoute: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/validacao/primeiros-clientes/acme-corp",
      },
    },
  },
}
