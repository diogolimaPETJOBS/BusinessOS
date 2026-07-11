import * as React from "react"

import { cn } from "@/lib/utils"

interface EmptyStateProps {
  title: string
  description?: string
  /** Slot for a CTA button, e.g. <Button>Criar registo</Button>. */
  action?: React.ReactNode
  className?: string
}

/**
 * Shown when a collection has zero records, or a single-record page's
 * content file doesn't exist yet.
 */
export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border p-10 text-center",
        className
      )}
    >
      <div
        aria-hidden
        className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-lg text-muted-foreground"
      >
        —
      </div>
      <div className="space-y-1">
        <h3 className="text-base font-medium text-foreground">{title}</h3>
        {description ? (
          <p className="max-w-sm text-sm text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}
