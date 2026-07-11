import * as React from "react"

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { Separator } from "@/components/ui/separator"

interface AppShellProps {
  children: React.ReactNode
}

/**
 * Root layout wrapper: sidebar + main content area, responsive.
 * Mounted once in app/layout.tsx around all page content.
 */
export function AppShell({ children }: AppShellProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium text-muted-foreground">
            BusinessOS
          </span>
        </header>
        <main className="flex flex-1 flex-col px-6 py-6">
          <div className="mx-auto w-full max-w-5xl space-y-6">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
