"use client"

import * as React from "react"
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react"
import { cn } from "cn"

import { formatCve } from "../lib/format.js"

/**
 * Charts, drawn by hand in SVG on Carbon tokens: no chart library (D-18 keeps
 * `@carbon/react` out). One axis per chart, never two: a measure of another scale gets its own chart.
 * Thin marks (bars ≤ 24 px with a 4 px rounded data end, 2 px lines, 8 px markers), hairline grid,
 * a legend for two or more series, a hover tooltip, and every chart's figures in a table under it,
 * so nothing is read from colour alone.
 *
 * Props are plain data, so Server Components render them: colours from `./chart-colours`, values in a
 * `unit` the chart formats itself ("cve": "2 500 CVE"; "count": "12").
 */
type ChartUnit = "cve" | "count" | "decimal"
const decimalFormat = new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 3, useGrouping: false })
const formatters: Record<ChartUnit, (value: number) => string> = {
  cve: formatCve,
  count: (value) => new Intl.NumberFormat("pt-PT").format(value).replace(/\s/g, "\u00a0"),
  /** A measured value with up to 3 decimals (laboratory values). */
  decimal: (value) => decimalFormat.format(value),
}

type ChartSeries = { key: string; name: string; colour: string; values: number[] }

const grid = "var(--gds-border-subtle-01)"
const axisText = "var(--gds-text-secondary)"
const compact = new Intl.NumberFormat("pt-PT", { notation: "compact", maximumFractionDigits: 1 })
const plain = new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 })

/** Axis ticks: full under 10 000, compact from there ("10 mil"); decimals when the unit has them. */
function tickLabel(value: number, max: number, fractional = false): string {
  if (fractional) return decimalFormat.format(value)
  return Math.abs(max) >= 10_000 ? compact.format(value) : plain.format(value).replace(/\s/g, "\u00a0")
}

type TickOptions = {
  /** Start the axis at 0 (money, counts); false fits it to the data (a haemoglobin of 10 to 14). Default true. */
  zero?: boolean
  /** Ticks may be decimals (default: whole numbers). */
  fractional?: boolean
}

/** Up to five round ticks from 0 (or a negative floor) to just above the largest value. */
function niceTicks(min: number, max: number, { zero = true, fractional = false }: TickOptions = {}): number[] {
  const low = zero ? Math.min(0, min) : min
  const high = zero ? Math.max(0, max) : max
  if (low === high) {
    if (zero) return [0, 1]
    const around = Math.max(Math.abs(low) * 0.1, fractional ? 0.1 : 1)
    return niceTicks(low - around, high + around, { zero, fractional })
  }
  const raw = (high - low) / 4
  const magnitude = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * magnitude).find((s) => s >= raw) ?? raw
  const round = (value: number) => (fractional ? Math.round(value * 1e6) / 1e6 : Math.round(value))
  const ticks: number[] = []
  for (let t = Math.floor(low / step) * step; t <= high + step * 0.001; t += step) ticks.push(round(t))
  if (ticks[ticks.length - 1]! < high) ticks.push(round(ticks[ticks.length - 1]! + step))
  return ticks
}

/** The container's width, for SVG drawn in real pixels (text never stretched). */
function useWidth<T extends HTMLElement>(fallback = 600): [React.RefObject<T | null>, number] {
  const ref = React.useRef<T>(null)
  const [width, setWidth] = React.useState(fallback)
  React.useEffect(() => {
    const element = ref.current
    if (!element || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(([entry]) => entry && setWidth(Math.max(240, Math.round(entry.contentRect.width))))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [ref, width]
}

/** A rect with 4 px rounded corners at the data end only, square at the baseline. */
function barPath(x: number, y: number, width: number, height: number, direction: "up" | "right"): string {
  const r = Math.min(4, direction === "up" ? width / 2 : height / 2, direction === "up" ? height : width)
  if (r <= 0) return ""
  if (direction === "up") {
    return `M${x},${y + height}V${y + r}Q${x},${y} ${x + r},${y}H${x + width - r}Q${x + width},${y} ${x + width},${y + r}V${y + height}Z`
  }
  return `M${x},${y}H${x + width - r}Q${x + width},${y} ${x + width},${y + r}V${y + height - r}Q${x + width},${y + height} ${x + width - r},${y + height}H${x}Z`
}

function Legend({ series }: { series: { name: string; colour: string }[] }) {
  if (series.length < 2) return null
  return (
    <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-[length:var(--gds-label-01-font-size)] text-[var(--gds-text-secondary)]">
      {series.map((s) => (
        <li key={s.name} className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block size-3 rounded-[2px]" style={{ background: s.colour }} />
          {s.name}
        </li>
      ))}
    </ul>
  )
}

function Tooltip({ x, y, width, children }: { x: number; y: number; width: number; children: React.ReactNode }) {
  const left = Math.min(Math.max(x, 8), width - 8)
  return (
    <div
      role="presentation"
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full bg-[var(--gds-background-inverse)] px-3 py-2 text-[length:var(--gds-label-01-font-size)] whitespace-nowrap text-[var(--gds-text-inverse)] shadow"
      style={{ left, top: y - 8 }}
    >
      {children}
    </div>
  )
}

/** The figures of a chart as a table, under a disclosure: the accessible view and the print view. */
function ChartTable({ caption, columns, rows }: { caption: string; columns: string[]; rows: (string | number)[][] }) {
  return (
    <details className="mt-3 text-[length:var(--gds-body-compact-01-font-size)]">
      <summary className="cursor-pointer text-[var(--gds-link-primary)]">Ver valores</summary>
      <table className="mt-2 w-full border-collapse tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{columns.map((c, i) => <th key={c} scope="col" className={cn("border-b border-[var(--gds-border-subtle-01)] py-1 font-semibold", i ? "text-right" : "text-left")}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>{row.map((cell, i) => (i ? <td key={i} className="border-b border-[var(--gds-border-subtle-01)] py-1 text-right">{cell}</td> : <th key={i} scope="row" className="border-b border-[var(--gds-border-subtle-01)] py-1 text-left font-normal">{cell}</th>))}</tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="py-8 text-center text-[length:var(--gds-body-compact-01-font-size)] text-[var(--gds-text-secondary)]">{children}</p>
}

type StatTileProps = {
  label: string
  value: string
  /** Change against a named period: the text ("+12% vs. mês anterior"), its direction and whether that is good. */
  delta?: { text: string; trend: "up" | "down" | "flat"; good: boolean | null } | null
  hint?: React.ReactNode
  className?: string
}

/** A figure with its label and, optionally, its change: the indicators of a panel. */
function StatTile({ label, value, delta, hint, className }: StatTileProps) {
  const Icon = delta?.trend === "up" ? ArrowUpRight : delta?.trend === "down" ? ArrowDownRight : ArrowRight
  const tone = delta?.good === true ? "text-[var(--gds-color-green-60)]" : delta?.good === false ? "text-[var(--gds-support-error)]" : "text-[var(--gds-text-secondary)]"
  return (
    <div data-slot="carbon-stat-tile" className={cn("bg-[var(--gds-layer-01)] p-4", className)}>
      <p className="text-[length:var(--gds-label-01-font-size)] text-[var(--gds-text-secondary)]">{label}</p>
      <p className="mt-2 text-[1.75rem] leading-9 font-semibold text-[var(--gds-text-primary)]">{value}</p>
      {delta && (
        <p className={cn("mt-1 flex items-center gap-1 text-[length:var(--gds-label-01-font-size)]", tone)}>
          <Icon aria-hidden="true" className="size-4" />
          {delta.text}
        </p>
      )}
      {hint && <p className="mt-1 text-[length:var(--gds-label-01-font-size)] text-[var(--gds-text-helper)]">{hint}</p>}
    </div>
  )
}

type ColumnChartProps = {
  /** Names the chart for assistive technology and the table's caption. */
  label: string
  categories: string[]
  series: ChartSeries[]
  unit?: ChartUnit
  height?: number
  empty?: string
}

/** Grouped columns on one axis: entries and exits by day or month. */
function ColumnChart({ label, categories, series, unit = "cve", height = 220, empty = "Sem movimentos neste período." }: ColumnChartProps) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = React.useState<number | null>(null)
  const format = formatters[unit]
  const all = series.flatMap((s) => s.values)
  if (!categories.length || all.every((v) => v === 0)) return <Empty>{empty}</Empty>
  const ticks = niceTicks(Math.min(...all), Math.max(...all))
  const left = 56
  const bottom = 24
  const plotWidth = width - left - 8
  const plotHeight = height - bottom - 8
  const top = ticks[ticks.length - 1]!
  const floor = ticks[0]!
  const y = (v: number) => 8 + plotHeight - ((v - floor) / (top - floor)) * plotHeight
  const band = plotWidth / categories.length
  const barWidth = Math.max(2, Math.min(24, (band * 0.7 - 2 * (series.length - 1)) / series.length))
  const groupWidth = barWidth * series.length + 2 * (series.length - 1)
  const every = Math.ceil(categories.length / Math.max(1, Math.floor(plotWidth / 56)))
  return (
    <div>
      <Legend series={series} />
      <div ref={ref} className="relative w-full min-w-0" onMouseLeave={() => setHover(null)}>
        <svg role="img" aria-label={label} width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="block">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={left} x2={width - 8} y1={y(t)} y2={y(t)} stroke={grid} strokeWidth={1} />
              <text x={left - 6} y={y(t)} dy="0.32em" textAnchor="end" fontSize={11} fill={axisText} className="tabular-nums">{tickLabel(t, top)}</text>
            </g>
          ))}
          {categories.map((category, i) => {
            const x0 = left + band * i + (band - groupWidth) / 2
            return (
              <g key={category} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={-1}>
                <rect x={left + band * i} y={8} width={band} height={plotHeight} fill="transparent" />
                {hover === i && <rect x={left + band * i} y={8} width={band} height={plotHeight} fill="var(--gds-layer-hover-01)" />}
                {series.map((s, j) => {
                  const v = s.values[i] ?? 0
                  const top0 = Math.min(y(v), y(0))
                  const h = Math.abs(y(v) - y(0))
                  return <path key={s.key} d={barPath(x0 + j * (barWidth + 2), top0, barWidth, h, "up")} fill={s.colour} />
                })}
                {i % every === 0 && <text x={left + band * i + band / 2} y={height - 6} textAnchor="middle" fontSize={11} fill={axisText}>{category}</text>}
              </g>
            )
          })}
          <line x1={left} x2={width - 8} y1={y(0)} y2={y(0)} stroke="var(--gds-border-strong-01)" strokeWidth={1} />
        </svg>
        {hover !== null && (
          <Tooltip x={left + band * hover + band / 2} y={8} width={width}>
            <p className="font-semibold">{categories[hover]}</p>
            {series.map((s) => <p key={s.key}>{s.name}: {format(s.values[hover] ?? 0)}</p>)}
          </Tooltip>
        )}
      </div>
      <ChartTable caption={label} columns={["Período", ...series.map((s) => s.name)]} rows={categories.map((c, i) => [c, ...series.map((s) => format(s.values[i] ?? 0))])} />
    </div>
  )
}

type LineChartProps = {
  label: string
  categories: string[]
  series: ChartSeries
  unit?: ChartUnit
  height?: number
  empty?: string
  /** The axis starts at 0 (default). `false` fits it to the values, for a measure that varies little (a haemoglobin). */
  zeroBased?: boolean
}

/** One series over time with a crosshair: the running balance, or a measured value with `unit="decimal"`. */
function LineChart({ label, categories, series, unit = "cve", height = 180, empty = "Sem movimentos neste período.", zeroBased = true }: LineChartProps) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = React.useState<number | null>(null)
  const format = formatters[unit]
  if (!categories.length) return <Empty>{empty}</Empty>
  const values = series.values
  const fractional = unit === "decimal"
  const ticks = niceTicks(Math.min(...values), Math.max(...values), { zero: zeroBased, fractional })
  const left = fractional ? 64 : 56
  const bottom = 24
  const plotWidth = width - left - 16
  const plotHeight = height - bottom - 8
  const top = ticks[ticks.length - 1]!
  const floor = ticks[0]!
  const x = (i: number) => left + (categories.length === 1 ? plotWidth / 2 : (plotWidth * i) / (categories.length - 1))
  const y = (v: number) => 8 + plotHeight - ((v - floor) / (top - floor)) * plotHeight
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ")
  const every = Math.ceil(categories.length / Math.max(1, Math.floor(plotWidth / 56)))
  const onMove = (event: React.MouseEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const position = event.clientX - box.left
    let nearest = 0
    for (let i = 1; i < categories.length; i++) if (Math.abs(x(i) - position) < Math.abs(x(nearest) - position)) nearest = i
    setHover(nearest)
  }
  const last = values.length - 1
  return (
    <div>
      <div ref={ref} className="relative w-full min-w-0" onMouseLeave={() => setHover(null)}>
        <svg role="img" aria-label={label} width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="block" onMouseMove={onMove}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={left} x2={width - 16} y1={y(t)} y2={y(t)} stroke={grid} strokeWidth={1} />
              <text x={left - 6} y={y(t)} dy="0.32em" textAnchor="end" fontSize={11} fill={axisText} className="tabular-nums">{tickLabel(t, Math.max(Math.abs(top), Math.abs(floor)), fractional)}</text>
            </g>
          ))}
          {categories.map((c, i) => (i % every === 0 ? <text key={c} x={x(i)} y={height - 6} textAnchor="middle" fontSize={11} fill={axisText}>{c}</text> : null))}
          <polyline points={points} fill="none" stroke={series.colour} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={8} y2={8 + plotHeight} stroke="var(--gds-border-strong-01)" strokeWidth={1} />}
          {(hover !== null ? [hover] : [last]).map((i) => (
            <circle key={i} cx={x(i)} cy={y(values[i]!)} r={4} fill={series.colour} stroke="var(--gds-layer-01)" strokeWidth={2} />
          ))}
        </svg>
        {hover !== null && (
          <Tooltip x={x(hover)} y={y(values[hover]!)} width={width}>
            <p className="font-semibold">{categories[hover]}</p>
            <p>{series.name}: {format(values[hover]!)}</p>
          </Tooltip>
        )}
      </div>
      <ChartTable caption={label} columns={["Período", series.name]} rows={categories.map((c, i) => [c, format(values[i] ?? 0)])} />
    </div>
  )
}

type BarListProps = {
  label: string
  rows: { label: string; value: number }[]
  colour: string
  unit?: ChartUnit
  empty?: string
}

/** Horizontal bars with the value and share at the tip: one series split by category, method, person. */
function BarList({ label, rows, colour, unit = "cve", empty = "Sem movimentos neste período." }: BarListProps) {
  const format = formatters[unit]
  const total = rows.reduce((sum, row) => sum + row.value, 0)
  if (!rows.length || total === 0) return <Empty>{empty}</Empty>
  const max = Math.max(...rows.map((r) => r.value))
  const share = (v: number) => `${Math.round((v / total) * 100)}%`
  return (
    <div>
      <ul aria-label={label} className="grid gap-3">
        {rows.map((row) => (
          <li key={row.label} className="grid gap-1" title={`${row.label}: ${format(row.value)} (${share(row.value)})`}>
            <div className="flex items-baseline justify-between gap-3 text-[length:var(--gds-body-compact-01-font-size)]">
              <span className="min-w-0 truncate text-[var(--gds-text-primary)]">{row.label}</span>
              <span className="shrink-0 tabular-nums text-[var(--gds-text-secondary)]">{format(row.value)} · {share(row.value)}</span>
            </div>
            <svg aria-hidden="true" width="100%" height={12} className="block">
              <rect x={0} y={2} width="100%" height={8} fill="var(--gds-layer-accent-01)" />
              <rect x={0} y={2} width={`${(row.value / max) * 100}%`} height={8} fill={colour} rx={0} />
            </svg>
          </li>
        ))}
      </ul>
      <ChartTable caption={label} columns={["", "Valor", "Parte"]} rows={rows.map((r) => [r.label, format(r.value), share(r.value)])} />
    </div>
  )
}

type SparklineProps = {
  /** What the line shows, for assistive technology: "Peso: de 4,4 a 7,8 kg". */
  label: string
  /** Oldest first, one per column of the table it sits in; null where that column has no value. */
  values: (number | null)[]
  colour?: string
  width?: number
  height?: number
}

/**
 * A trend at the end of a table row: one thin line, no axis, the last value marked. The figures are
 * the row's own cells, so it has no table or tooltip of its own. Fewer than two values draw nothing.
 * Points keep their column's place; a column without a value is skipped by the line.
 */
function Sparkline({ label, values, colour = "var(--gds-icon-secondary)", width = 72, height = 20 }: SparklineProps) {
  const known = values.flatMap((value, index) => (typeof value === "number" && Number.isFinite(value) ? [{ index, value }] : []))
  if (known.length < 2) return null
  const pad = 3
  const min = Math.min(...known.map((point) => point.value))
  const max = Math.max(...known.map((point) => point.value))
  const x = (index: number) => pad + ((width - 2 * pad) * index) / Math.max(1, values.length - 1)
  const y = (value: number) => (max === min ? height / 2 : pad + (height - 2 * pad) * (1 - (value - min) / (max - min)))
  const last = known[known.length - 1]!
  return (
    <svg role="img" aria-label={label} width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="inline-block align-middle" data-slot="sparkline">
      <polyline points={known.map((point) => `${x(point.index)},${y(point.value)}`).join(" ")} fill="none" stroke={colour} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(last.index)} cy={y(last.value)} r={2.5} fill={colour} />
    </svg>
  )
}

export { BarList, ColumnChart, LineChart, niceTicks, Sparkline, StatTile }
export type { BarListProps, ChartSeries, ChartUnit, ColumnChartProps, LineChartProps, SparklineProps, StatTileProps, TickOptions }
