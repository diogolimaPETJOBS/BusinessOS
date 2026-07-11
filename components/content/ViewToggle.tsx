"use client"

import * as React from "react"
import { LayoutGrid, List } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type ViewMode = "grid" | "list"

const STORAGE_KEY_PREFIX = "bos:view:"

interface ViewToggleProps {
  /** Route segment used to namespace the localStorage key, e.g. "primeiros-clientes". */
  routeSegment: string
  /** Controlled value. If omitted, ViewToggle manages its own state + localStorage. */
  value?: ViewMode
  /** Called whenever the mode changes (controlled or uncontrolled). */
  onChange?: (mode: ViewMode) => void
}

/**
 * Grid/list switch built on ui/toggle-group.
 *
 * Persistence contract (spec §6.3): localStorage key `bos:view:{routeSegment}`,
 * default "grid". Works as an uncontrolled component out of the box (reads/writes
 * localStorage itself); pass `value`/`onChange` to control it externally instead
 * (e.g. if a parent needs the current mode to pick between CardGrid/CardList) —
 * when controlled, ViewToggle still mirrors changes to localStorage.
 */
export function ViewToggle({ routeSegment, value, onChange }: ViewToggleProps) {
  const storageKey = `${STORAGE_KEY_PREFIX}${routeSegment}`
  const [internalMode, setInternalMode] = React.useState<ViewMode>("grid")

  React.useEffect(() => {
    if (typeof window === "undefined") return
    const stored = window.localStorage.getItem(storageKey)
    if (stored === "grid" || stored === "list") {
      setInternalMode(stored)
    }
    // Only read on mount / when the route segment changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey])

  const mode = value ?? internalMode

  const handleChange = React.useCallback(
    (next: string) => {
      if (next !== "grid" && next !== "list") return
      setInternalMode(next)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(storageKey, next)
      }
      onChange?.(next)
    },
    [onChange, storageKey]
  )

  return (
    <ToggleGroup
      type="single"
      value={mode}
      onValueChange={(next) => {
        if (next) handleChange(next)
      }}
      className="justify-start"
    >
      <ToggleGroupItem value="grid" aria-label="Vista em grelha" className="rounded-md">
        <LayoutGrid className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="list" aria-label="Vista em lista" className="rounded-md">
        <List className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
