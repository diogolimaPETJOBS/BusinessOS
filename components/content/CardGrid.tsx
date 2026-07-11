import * as React from "react"

import { cn } from "@/lib/utils"

interface CardGridProps {
  children: React.ReactNode
  className?: string
}

/** Responsive grid layout container for EntityCards, used on collection pages. */
export function CardGrid({ children, className }: CardGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  )
}
