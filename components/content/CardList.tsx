import * as React from "react"

import { cn } from "@/lib/utils"

interface CardListProps {
  children: React.ReactNode
  className?: string
}

/**
 * Vertical list/row layout container for EntityCards — denser than
 * CardGrid, one row per entity. Pass EntityCards with layout="list".
 */
export function CardList({ children, className }: CardListProps) {
  return <div className={cn("flex flex-col gap-2", className)}>{children}</div>
}
