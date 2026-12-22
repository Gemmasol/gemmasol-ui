import * as React from "react"
import { cn } from "cn"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "./button.js"

/**
 * Carbon pagination bar, reduced to what the screens ask for: the status
 * "Página 1 de 100 · 2534 resultados" and only the previous and next buttons, never every page.
 * Pages are links (GET), so it renders on the server; pass the framework's link as `link`. A missing
 * href disables that button (first or last page).
 */
type PaginationProps = {
  page: number
  pageCount: number
  total: number
  prevHref?: string | null
  nextHref?: string | null
  /** The link component, e.g. Next's `Link`; a plain `<a>` by default. */
  link?: React.ElementType
  /** Singular and plural of what is counted. */
  noun?: [string, string]
  className?: string
}

const number = new Intl.NumberFormat("pt-PT")

function paginationStatus(page: number, pageCount: number, total: number, [one, many]: [string, string] = ["resultado", "resultados"]) {
  return `Página ${number.format(page)} de ${number.format(Math.max(pageCount, 1))} · ${number.format(total)} ${total === 1 ? one : many}`
}

function Pagination({ page, pageCount, total, prevHref, nextHref, link: Link = "a", noun, className }: PaginationProps) {
  const step = (href: string | null | undefined, label: string, icon: React.ReactNode) =>
    href ? (
      <Button asChild variant="ghost" size="icon-lg" className="border-l border-[var(--gds-border-subtle-01)]">
        <Link href={href} aria-label={label}>{icon}</Link>
      </Button>
    ) : (
      <Button type="button" variant="ghost" size="icon-lg" disabled aria-label={label} className="border-l border-[var(--gds-border-subtle-01)] disabled:bg-transparent disabled:text-[var(--gds-icon-disabled)]">
        {icon}
      </Button>
    )
  return (
    <nav aria-label="Paginação" data-slot="carbon-pagination" className={cn("flex h-12 items-center justify-between border-t border-[var(--gds-border-subtle-01)] bg-[var(--gds-layer-01)] text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)] text-[var(--gds-text-primary)]", className)}>
      <p className="truncate px-4">{paginationStatus(page, pageCount, total, noun)}</p>
      <div className="flex shrink-0 items-stretch">
        {step(prevHref, "Página anterior", <ChevronLeft aria-hidden="true" className="size-5" />)}
        {step(nextHref, "Página seguinte", <ChevronRight aria-hidden="true" className="size-5" />)}
      </div>
    </nav>
  )
}

export { Pagination, paginationStatus }
export type { PaginationProps }
