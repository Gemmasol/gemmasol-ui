"use client"

import * as React from "react"
import { cn } from "cn"

/**
 * The thin bar above a site's header, when one organisation has several sites: on the left a tab per
 * site (one link each; the current one is white with a blue top line), on the right the current
 * site's options (language, search, sign in) as `SiteBarAction`. It scrolls away; the header below
 * stays. Put it above `MegaNavigation` with the `dark` or `light` variant: the `transparent` one is
 * fixed over the page and would cover it. On a phone the tabs scroll sideways, starting at the current one.
 */

const focus = "outline-2 -outline-offset-2 outline-transparent focus-visible:outline-[var(--cds-focus)]"
const item = "flex h-10 shrink-0 items-center gap-2 px-4 whitespace-nowrap text-[var(--cds-text-secondary)] no-underline hover:bg-[var(--cds-layer-hover-02)] hover:text-[var(--cds-text-primary)]"

type SiteBarSite = {
  label: string
  href: string
  /** The site the visitor is in. */
  current?: boolean
  external?: boolean
}

type SiteBarProps = {
  sites: readonly SiteBarSite[]
  /** Names the list of sites for screen readers. */
  label?: string
  /** The current site's options, as `SiteBarAction`. */
  actions?: React.ReactNode
  /**
   * The link component, e.g. Next's `Link`; a plain `<a>` by default. In Next, pass it from a client
   * component: a Server Component cannot hand a function to this one.
   */
  link?: React.ElementType
  className?: string
  /** Width and padding of the content, to line up with the header below. */
  containerClassName?: string
}

function SiteBar({ sites, label = "Sites", actions, link: Link = "a", className, containerClassName }: SiteBarProps) {
  const tabs = React.useRef<HTMLElement>(null)
  const currentHref = sites.find((site) => site.current)?.href
  // When the tabs do not fit, bring the current one into view (sideways only: the page does not move).
  React.useEffect(() => {
    const nav = tabs.current
    const current = nav?.querySelector<HTMLElement>("[aria-current]")
    if (!nav || !current) return
    const end = current.offsetLeft + current.offsetWidth
    if (end > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = end - nav.clientWidth
  }, [currentHref])
  return (
    <div data-slot="carbon-site-bar" className={cn("bg-[var(--cds-layer-02)] text-[length:var(--cds-body-compact-01-font-size)] leading-[var(--cds-body-compact-01-line-height)] print:hidden", className)}>
      <div className={cn("flex h-10 items-stretch", containerClassName)}>
        <nav ref={tabs} aria-label={label} className="relative min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
          <ul className="flex h-full">
            {sites.map((site) => (
              <li key={site.href} className="flex">
                <Link
                  href={site.href}
                  aria-current={site.current ? "true" : undefined}
                  {...(site.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={cn(
                    item,
                    "aria-current:bg-[var(--cds-layer-01)] aria-current:text-[var(--cds-text-primary)] aria-current:shadow-[inset_0_3px_0_var(--cds-border-interactive)]",
                    focus,
                  )}
                >
                  {site.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {actions && <div className="flex shrink-0 items-stretch">{actions}</div>}
      </div>
    </div>
  )
}

type SiteBarActionProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** Its name. Shown from `md` up; below, only the icon shows and the name stays for screen readers. */
  label: string
  /** A 16 px icon, decorative. */
  icon?: React.ReactNode
  /** Makes it a link. */
  href?: string
  /** The link component, used with `href`. */
  link?: React.ElementType
  /** After the label, e.g. a chevron for a menu. */
  trailing?: React.ReactNode
}

/** One option of the current site: a link with `href`, a button otherwise (a menu's trigger with `asChild`). */
function SiteBarAction({ label, icon, href, link, trailing, className, type = "button", ...props }: SiteBarActionProps) {
  const Component: React.ElementType = href ? (link ?? "a") : "button"
  return (
    <Component
      data-slot="carbon-site-bar-action"
      {...(href ? { href } : { type })}
      {...props}
      className={cn(item, "[&_svg]:size-4 [&_svg]:shrink-0", focus, className)}
    >
      {icon}
      <span className={cn(icon && "max-md:sr-only")}>{label}</span>
      {trailing && <span className="max-md:hidden">{trailing}</span>}
    </Component>
  )
}

export { SiteBar, SiteBarAction }
export type { SiteBarActionProps, SiteBarProps, SiteBarSite }
