"use client"

import * as React from "react"

import { CardGrid } from "@/components/content/CardGrid"
import { CardList } from "@/components/content/CardList"
import { EntityCard } from "@/components/content/EntityCard"
import { EmptyState } from "@/components/content/EmptyState"
import { ViewToggle, type ViewMode } from "@/components/content/ViewToggle"

const STORAGE_KEY_PREFIX = "bos:view:"

export interface CollectionBrowserItem {
  key: string
  title: string
  metadata?: { label: string; value: string }[]
  snippet?: string
  href?: string
}

interface CollectionBrowserProps {
  /** Route segment used to namespace the localStorage key, e.g. "primeiros-clientes". */
  routeSegment: string
  items: CollectionBrowserItem[]
  emptyTitle: string
  emptyDescription?: string
}

/**
 * Wires ViewToggle (grid/list persistence, spec §6.3) together with
 * CardGrid/CardList/EntityCard/EmptyState for a collection page. Controls
 * ViewToggle so the grid/list container always matches the persisted mode,
 * including on first mount after reading localStorage.
 */
export function CollectionBrowser({
  routeSegment,
  items,
  emptyTitle,
  emptyDescription,
}: CollectionBrowserProps) {
  const [mode, setMode] = React.useState<ViewMode>("grid")

  React.useEffect(() => {
    if (typeof window === "undefined") return
    const stored = window.localStorage.getItem(`${STORAGE_KEY_PREFIX}${routeSegment}`)
    if (stored === "grid" || stored === "list") {
      setMode(stored)
    }
  }, [routeSegment])

  if (items.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  const Container = mode === "list" ? CardList : CardGrid

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <ViewToggle routeSegment={routeSegment} value={mode} onChange={setMode} />
      </div>
      <Container>
        {items.map((item) => (
          <EntityCard
            key={item.key}
            title={item.title}
            metadata={item.metadata}
            snippet={item.snippet}
            href={item.href}
            layout={mode}
          />
        ))}
      </Container>
    </div>
  )
}
