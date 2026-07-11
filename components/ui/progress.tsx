import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Segmented usage meter — the "Operations" / "Data transfer" stat-card
 * pattern: a row of discrete pill cells rather than one smooth bar. Cells
 * within the filled proportion of `value`/`max` render solid in `color`;
 * the remaining cells render hollow with a dashed outline (unused
 * capacity), matching the reference design.
 */
export type ProgressColor = "rose" | "indigo" | "sky" | "amber" | "primary"

const PROGRESS_COLOR_FILL: Record<ProgressColor, string> = {
  rose: "bg-rose",
  indigo: "bg-indigo",
  sky: "bg-sky",
  amber: "bg-amber",
  primary: "bg-primary",
}

export interface ProgressProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  /** Current amount used. */
  value: number
  /** Amount representing 100%. Defaults to 100. */
  max?: number
  /** Number of discrete cells to render. Defaults to 10. */
  segments?: number
  /** Fill color for the "used" cells. Defaults to "primary". */
  color?: ProgressColor
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    { value, max = 100, segments = 10, color = "primary", className, ...props },
    ref
  ) => {
    const safeMax = max > 0 ? max : 100
    const clampedValue = Math.min(Math.max(value, 0), safeMax)
    const filledSegments = Math.round((clampedValue / safeMax) * segments)

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        className={cn("flex items-center gap-1.5", className)}
        {...props}
      >
        {Array.from({ length: segments }, (_, index) => {
          const isFilled = index < filledSegments
          return (
            <span
              key={index}
              className={cn(
                "h-2.5 flex-1 rounded-full",
                isFilled
                  ? PROGRESS_COLOR_FILL[color]
                  : "border border-dashed border-muted-foreground/40 bg-transparent"
              )}
            />
          )
        })}
      </div>
    )
  }
)
Progress.displayName = "Progress"

export { Progress }
