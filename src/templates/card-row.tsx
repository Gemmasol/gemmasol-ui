"use client"

import * as React from "react"
import { cn } from "cn"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { IconButton } from "../components/icon-button.js"

/**
 * Cards on one row that slides sideways, for more of them than fit. It never moves by itself: the buttons,
 * a swipe or the arrow keys move it. The buttons show only when something is out of sight.
 */
function CardRow({ label, className, children }: { /** Names the row. */ label: string; className?: string; children: React.ReactNode }) {
  const row = React.useRef<HTMLDivElement>(null)
  const [edge, setEdge] = React.useState({ start: true, end: true })

  React.useEffect(() => {
    const element = row.current
    if (!element) return
    const measure = () => setEdge({ start: element.scrollLeft <= 1, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 1 })
    measure()
    element.addEventListener("scroll", measure, { passive: true })
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure)
    observer?.observe(element)
    return () => {
      element.removeEventListener("scroll", measure)
      observer?.disconnect()
    }
  }, [])

  const slide = (direction: 1 | -1) => row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })

  return (
    <div data-slot="site-card-row" className={className}>
      <div ref={row} role="region" aria-label={label} tabIndex={0} className="snap-x snap-proximity overflow-x-auto pb-4 outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gds-focus)]">
        <ul className="flex gap-4 *:w-[min(20rem,85vw)] *:shrink-0 *:snap-start">{React.Children.map(children, (child) => child && <li>{child}</li>)}</ul>
      </div>
      {!(edge.start && edge.end) && (
        <div className="mt-2 flex justify-end">
          <IconButton type="button" size="lg" label="Anteriores" disabled={edge.start} onClick={() => slide(-1)}><ArrowLeft aria-hidden="true" /></IconButton>
          <IconButton type="button" size="lg" label="Seguintes" disabled={edge.end} onClick={() => slide(1)}><ArrowRight aria-hidden="true" /></IconButton>
        </div>
      )}
    </div>
  )
}

export { CardRow }
