import * as React from "react"

import { cn } from "@/lib/utils"
import { Badge } from "./badge"

/**
 * Lightweight, dependency-free grouped bar chart (plain divs + Tailwind) —
 * reproduces the "Statistics" screen pattern: rounded-top bars grouped per
 * category, faint gridlines with axis labels, a diagonal-hatch placeholder
 * for not-yet-available data, an optional dark pill badge overlaid near the
 * top of a specific bar, and a legend row below the chart.
 */
export type BarChartColor = "chart-1" | "chart-2" | "chart-3" | "chart-4" | "chart-5"

const BAR_CHART_COLOR_BG: Record<BarChartColor, string> = {
  "chart-1": "bg-chart-1",
  "chart-2": "bg-chart-2",
  "chart-3": "bg-chart-3",
  "chart-4": "bg-chart-4",
  "chart-5": "bg-chart-5",
}

/** One bar within a category group. */
export interface BarChartDataPoint {
  /** Must match a `BarChartSeriesConfig.key`. */
  seriesKey: string
  value: number
  /** Renders as a diagonal-hatch placeholder instead of a solid fill. */
  empty?: boolean
}

/** One x-axis position (e.g. a date), holding one bar per series. */
export interface BarChartCategory {
  label: string
  points: BarChartDataPoint[]
}

/** Series identity: which color it draws in and its legend label. */
export interface BarChartSeriesConfig {
  key: string
  label: string
  color: BarChartColor
}

/** Overlays a small dark pill (e.g. "87%") near the top of one specific bar. */
export interface BarChartBadge {
  categoryLabel: string
  seriesKey: string
  label: string
}

export interface BarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: BarChartCategory[]
  series: BarChartSeriesConfig[]
  /** Y-axis scale ceiling. Defaults to the max value across all data points. */
  maxValue?: number
  /** Number of horizontal gridlines/ticks (excluding the zero baseline). Defaults to 5. */
  tickCount?: number
  showGridlines?: boolean
  showLegend?: boolean
  badges?: BarChartBadge[]
}

const HATCH_BACKGROUND_IMAGE =
  "repeating-linear-gradient(45deg, hsl(var(--muted-foreground) / 0.35) 0px, hsl(var(--muted-foreground) / 0.35) 1.5px, transparent 1.5px, transparent 6px)"

function formatTick(value: number) {
  return value < 10 ? value.toFixed(1) : Math.round(value).toString()
}

const BarChart = React.forwardRef<HTMLDivElement, BarChartProps>(
  (
    {
      data,
      series,
      maxValue,
      tickCount = 5,
      showGridlines = true,
      showLegend = true,
      badges,
      className,
      ...props
    },
    ref
  ) => {
    const computedMax =
      maxValue ??
      Math.max(1, ...data.flatMap((category) => category.points.map((p) => p.value)))

    const ticks = Array.from({ length: tickCount }, (_, index) => {
      const step = tickCount - index
      return (computedMax / tickCount) * step
    })

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div className="flex gap-3">
          {showGridlines && (
            <div className="flex h-48 flex-col justify-between py-0.5 text-[10px] leading-none text-muted-foreground">
              {ticks.map((tick) => (
                <span key={tick}>{formatTick(tick)}</span>
              ))}
            </div>
          )}

          <div className="flex-1">
            <div className="relative h-48">
              {showGridlines &&
                ticks.map((tick) => (
                  <div
                    key={tick}
                    className="absolute left-0 right-0 border-t border-border/60"
                    style={{ top: `${(1 - tick / computedMax) * 100}%` }}
                  />
                ))}

              <div className="absolute inset-0 flex items-end justify-between gap-3">
                {data.map((category) => (
                  <div key={category.label} className="flex h-full items-end gap-1">
                    {category.points.map((point) => {
                      const config = series.find((s) => s.key === point.seriesKey)
                      const pct = Math.min(100, Math.max(0, (point.value / computedMax) * 100))
                      const badge = badges?.find(
                        (b) =>
                          b.categoryLabel === category.label &&
                          b.seriesKey === point.seriesKey
                      )

                      return (
                        <div
                          key={point.seriesKey}
                          className="relative flex h-full w-6 items-end"
                        >
                          {badge && (
                            <Badge
                              className="absolute left-1/2 z-10 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px]"
                              style={{ bottom: `${pct}%` }}
                            >
                              {badge.label}
                            </Badge>
                          )}
                          <div
                            className={cn(
                              "w-full rounded-t-lg",
                              point.empty
                                ? "bg-muted"
                                : config
                                  ? BAR_CHART_COLOR_BG[config.color]
                                  : "bg-chart-1"
                            )}
                            style={{
                              height: `${pct}%`,
                              ...(point.empty
                                ? { backgroundImage: HATCH_BACKGROUND_IMAGE }
                                : {}),
                            }}
                          />
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2 flex justify-between gap-3 text-[10px] text-muted-foreground">
              {data.map((category) => (
                <span key={category.label}>{category.label}</span>
              ))}
            </div>
          </div>
        </div>

        {showLegend && (
          <div className="mt-4 flex flex-wrap gap-2">
            {series.map((s) => (
              <div
                key={s.key}
                className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", BAR_CHART_COLOR_BG[s.color])} />
                {s.label}
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }
)
BarChart.displayName = "BarChart"

export { BarChart }
