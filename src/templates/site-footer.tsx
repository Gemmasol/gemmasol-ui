import * as React from "react"
import { cn } from "cn"

import { Button } from "../components/button.js"
import { Container } from "./section.js"

type FooterLink = { label: string; href: string }

type SiteFooterProps = Omit<React.ComponentProps<"footer">, "children"> & {
  /** The logo, in its version for dark surfaces. */
  brand: React.ReactNode
  /** What the business is, in a sentence. */
  description?: React.ReactNode
  /** Under the description: an address, a button, social links. */
  children?: React.ReactNode
  columns: readonly { title: string; links: readonly FooterLink[] }[]
  /** "© 2026 Empresa, Lda." */
  legal: React.ReactNode
  legalLinks?: readonly FooterLink[]
  /** The link component, e.g. Next's `Link`; a plain `<a>` by default. */
  link?: React.ElementType
}

function FooterAnchor({ item, link: Link }: { item: FooterLink; link: React.ElementType }) {
  return <Button asChild variant="inverse-ghost" className="h-auto justify-start p-0 text-left text-[length:inherit] whitespace-normal text-[inherit] hover:bg-transparent"><Link href={item.href}>{item.label}</Link></Button>
}

/** The foot of every page: who, where else to go, and the legal line. */
function SiteFooter({ brand, description, children, columns, legal, legalLinks = [], link = "a", className, ...props }: SiteFooterProps) {
  const id = React.useId()
  return (
    <footer data-slot="site-footer" className={cn("bg-[var(--cds-color-gray-100)] text-sm text-[var(--cds-color-gray-30)] print:hidden", className)} {...props}>
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_2fr]">
        <div className="max-w-sm space-y-5">
          <div className="text-lg font-semibold text-[var(--cds-text-on-color)]">{brand}</div>
          {description && <p className="leading-6">{description}</p>}
          {children}
        </div>
        <nav aria-label="Rodapé" className="grid grid-cols-2 gap-8 sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none">
          {columns.map((column, index) => (
            <div key={column.title}>
              <h2 id={`${id}-${index}`} className="font-semibold text-[var(--cds-text-on-color)]">{column.title}</h2>
              <ul aria-labelledby={`${id}-${index}`} className="mt-4 grid gap-3">{column.links.map((item) => <li key={item.label}><FooterAnchor item={item} link={link} /></li>)}</ul>
            </div>
          ))}
        </nav>
      </Container>
      <Container>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-[var(--cds-color-gray-80)] py-6 text-xs">
          <p>{legal}</p>
          {legalLinks.length > 0 && <ul className="flex flex-wrap gap-x-6 gap-y-2">{legalLinks.map((item) => <li key={item.label}><FooterAnchor item={item} link={link} /></li>)}</ul>}
        </div>
      </Container>
    </footer>
  )
}

export { SiteFooter }
export type { FooterLink, SiteFooterProps }
