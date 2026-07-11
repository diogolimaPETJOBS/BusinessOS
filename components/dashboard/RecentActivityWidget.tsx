import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

interface RecentActivityItem {
  title: string
  /** ISO 8601 timestamp string, or a pre-formatted display string. */
  updatedAt: string
  href: string
}

interface RecentActivityWidgetProps {
  items: RecentActivityItem[]
  className?: string
}

/**
 * Lists recently-updated entities. Presentational only — sorting/fetching
 * across lib/content happens where this is wired up, not here.
 */
export function RecentActivityWidget({
  items,
  className,
}: RecentActivityWidgetProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card p-4 text-card-foreground",
        className
      )}
    >
      <h3 className="mb-3 text-base font-medium">Atividade recente</h3>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Ainda não há atividade registada.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center justify-between gap-4 py-2.5 text-sm transition-colors hover:text-foreground first:pt-0 last:pb-0"
              >
                <span className="truncate text-foreground">{item.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {item.updatedAt}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
