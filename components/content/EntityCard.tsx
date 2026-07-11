import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

interface EntityCardMetadata {
  label: string
  value: string
}

interface EntityCardProps {
  title: string
  /** 1-2 key frontmatter fields, rendered as label/value pairs. */
  metadata?: EntityCardMetadata[]
  /** Short snippet of body/notes text. */
  snippet?: string
  /** If provided, the whole card links to this route. */
  href?: string
  /** Denser row layout for CardList; default is the card-grid layout. */
  layout?: "grid" | "list"
  className?: string
}

/**
 * Renders one entity (single-record or collection item) as a card: title,
 * 1-2 key metadata fields, and an optional short body snippet. Field names
 * are intentionally generic since concrete data shapes vary per entity type.
 */
export function EntityCard({
  title,
  metadata,
  snippet,
  href,
  layout = "grid",
  className,
}: EntityCardProps) {
  const isList = layout === "list"

  const content = (
    <div
      className={cn(
        "group rounded-lg border border-border bg-card p-4 text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
        isList && "flex items-center justify-between gap-4",
        className
      )}
    >
      <div className={cn("min-w-0 space-y-1", isList && "flex-1")}>
        <h3 className="truncate text-base font-medium leading-6">{title}</h3>
        {snippet ? (
          <p
            className={cn(
              "text-sm text-muted-foreground",
              isList ? "truncate" : "line-clamp-2"
            )}
          >
            {snippet}
          </p>
        ) : null}
      </div>
      {metadata && metadata.length > 0 ? (
        <div
          className={cn(
            "flex gap-3",
            isList
              ? "shrink-0 flex-row items-center"
              : "mt-3 flex-wrap items-center"
          )}
        >
          {metadata.slice(0, 2).map((field) => (
            <div key={field.label} className="text-xs">
              <span className="text-muted-foreground">{field.label}: </span>
              <span className="font-medium text-foreground">
                {field.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block focus:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-lg">
        {content}
      </Link>
    )
  }

  return content
}
