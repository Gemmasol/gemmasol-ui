import * as React from "react"
import { cn } from "cn"

import { Button } from "../components/button.js"

type Breadcrumb = { label: string; href?: string }

/** Where the page is in the site, for sites with more than two levels. The last one is the page itself. */
function Breadcrumbs({ items, link: Link = "a", className }: { items: readonly Breadcrumb[]; /** The link component, e.g. Next's `Link`. */ link?: React.ElementType; className?: string }) {
  return (
    <nav data-slot="site-breadcrumbs" aria-label="Localização" className={className}>
      <ol className="flex flex-wrap text-sm">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className={cn("flex items-center", !last && "after:mx-2 after:text-[var(--cds-text-secondary)] after:content-['/'/'']")}>
              {item.href && !last ? <Button asChild variant="link"><Link href={item.href}>{item.label}</Link></Button> : <span aria-current={last ? "page" : undefined}>{item.label}</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export { Breadcrumbs }
export type { Breadcrumb }
