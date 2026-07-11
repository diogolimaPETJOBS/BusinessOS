import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

interface SectionSummaryWidgetProps {
  sectionName: string
  completed: number
  total: number
  href: string
  className?: string
}

/**
 * Dashboard widget summarizing one section's completion, e.g.
 * "3 of 5 Direção pages filled in", with a plain div-based progress bar.
 */
export function SectionSummaryWidget({
  sectionName,
  completed,
  total,
  href,
  className,
}: SectionSummaryWidgetProps) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <Link
      href={href}
      className={cn(
        "block rounded-lg border border-border bg-card p-4 text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-medium">{sectionName}</h3>
        <span className="text-xs text-muted-foreground">
          {completed} de {total}
        </span>
      </div>
      <div
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${sectionName} concluído a ${pct}%`}
      >
        <div
          className="h-full rounded-full bg-foreground transition-[width]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </Link>
  )
}
