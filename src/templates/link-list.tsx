import * as React from "react"
import { cn } from "cn"
import { ChevronRight } from "lucide-react"

import { cardTitle, linked } from "./cards.js"

type LinkListItem = {
  title: string
  description?: React.ReactNode
  href: string
}

type LinkListProps = {
  items: readonly LinkListItem[]
  /** The link component, e.g. Next's `Link`; a plain `<a>` by default. */
  link?: React.ElementType
  /** Heading level of each title: `h3` under a `Section` title, `h2` under the page's `h1`. */
  as?: "h2" | "h3"
  className?: string
}

/**
 * Where to go next, one destination per row: a title, a line about it and a chevron, with rules between
 * rows. The whole row follows the link, which is named by the title alone. For a site's directories:
 * services, subjects, departments. With images or icons, use the cards. The first row has no space above:
 * put it 24 px (`mt-6`) under its heading.
 */
function LinkList({ items, link, as: Heading = "h3", className }: LinkListProps) {
  return (
    <ul data-slot="site-link-list" className={cn("text-[var(--gds-text-primary)]", className)}>
      {items.map((item) => (
        <li key={item.href} className={cn("group flex items-center gap-4 border-b border-[var(--gds-border-subtle-01)] py-5 first:pt-0", linked, "has-[[data-card-link]:focus-visible]:outline-offset-4")}>
          <div className="min-w-0 flex-1">
            <Heading className="text-lg leading-7 font-semibold [&_a]:text-[var(--gds-link-primary)] [&_a]:underline [&_a]:underline-offset-4 group-hover:[&_a]:text-[var(--gds-link-primary-hover)] group-hover:[&_a]:decoration-2">
              {cardTitle({ title: item.title, href: item.href, link })}
            </Heading>
            {item.description && <p className="mt-1 text-base leading-6">{item.description}</p>}
          </div>
          <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-[var(--gds-link-primary)]" />
        </li>
      ))}
    </ul>
  )
}

export { LinkList }
export type { LinkListItem, LinkListProps }
