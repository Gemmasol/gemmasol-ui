"use client"

import * as React from "react"
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { cn } from "cn"

import { Button } from "./button.js"

const bodyCompact = "text-[length:var(--cds-body-compact-01-font-size)] leading-[var(--cds-body-compact-01-line-height)]"
const headingCompact = "text-[length:var(--cds-heading-compact-01-font-size)] leading-[var(--cds-heading-compact-01-line-height)]"
const focus = "outline-2 outline-offset-[-2px] outline-transparent focus-visible:outline-[var(--cds-focus-inverse)]"
const panelFocus = "outline-2 outline-offset-[-2px] outline-transparent focus-visible:outline-[var(--cds-focus)]"

type MegaNavigationLink = {
  label: string
  href: string
  description?: string
  external?: boolean
}

type MegaNavigationSection = {
  title: string
  links: readonly MegaNavigationLink[]
  columns?: 1 | 2
}

type MegaNavigationFeature = MegaNavigationLink & {
  label: string
  description: string
  overline?: string
}

type MegaNavigationItem = {
  label: string
  href?: string
  current?: boolean
  sections?: readonly MegaNavigationSection[]
  feature?: MegaNavigationFeature
  footer?: { text: string; link: MegaNavigationLink }
}

type MegaNavigationVariant = "dark" | "light" | "transparent"

type MegaNavigationProps = {
  brand: React.ReactNode
  brandReversed?: React.ReactNode
  brandHref: string
  items: readonly MegaNavigationItem[]
  action?: MegaNavigationLink
  navigationLabel?: string
  variant?: MegaNavigationVariant
  className?: string
  containerClassName?: string
  /**
   * The link component, e.g. Next's `Link`; a plain `<a>` by default. In Next, pass it from a client
   * component: a Server Component cannot hand a function to this one.
   */
  link?: React.ElementType
}

function linkTarget(link: MegaNavigationLink) {
  return link.external ? { target: "_blank" as const, rel: "noreferrer" } : {}
}

/** The `link` of `MegaNavigation`, for every link inside it. */
const LinkContext = React.createContext<React.ElementType>("a")

function NavigationLink({ link, current = false, className, onClick, children }: { link: MegaNavigationLink; current?: boolean; className?: string; onClick?: React.MouseEventHandler<HTMLAnchorElement>; children?: React.ReactNode }) {
  const Link = React.useContext(LinkContext)
  return <Link href={link.href} aria-current={current ? "page" : undefined} className={className} onClick={onClick} {...linkTarget(link)}>{children ?? link.label}</Link>
}

function MegaPanel({ id, item, onNavigate }: { id: string; item: MegaNavigationItem; onNavigate: () => void }) {
  return (
    <div id={id} role="region" aria-label={`Menu ${item.label}`} className="absolute top-full right-0 left-0 z-50 border-y border-[var(--cds-border-subtle-01)] bg-[var(--cds-layer-01)] text-[var(--cds-text-primary)]">
      <div className={cn("mx-auto grid max-w-7xl gap-8 px-6 py-6", item.feature && "lg:grid-cols-[minmax(0,1fr)_18rem]")}>
        <div className={cn("grid gap-6", (item.sections?.length ?? 0) > 1 && "md:grid-cols-2")}>
          {item.sections?.map((section) => (
            <section key={section.title} aria-labelledby={`${id}-${section.title.replace(/\s+/g, "-").toLowerCase()}`}>
              <h3 id={`${id}-${section.title.replace(/\s+/g, "-").toLowerCase()}`} className="px-4 text-xs font-semibold tracking-[0.08em] text-[var(--cds-text-secondary)] uppercase">{section.title}</h3>
              <ul className={cn("mt-2 grid", section.columns === 2 && "sm:grid-cols-2")}>
                {section.links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <NavigationLink link={link} onClick={onNavigate} className={cn("block min-h-16 px-4 py-3 hover:bg-[var(--cds-layer-hover-01)]", panelFocus)}>
                      <span className="flex items-center gap-1 font-semibold">{link.label}{link.external && <ArrowUpRight aria-hidden="true" className="size-3.5" />}</span>
                      {link.description && <span className="mt-1 block text-sm text-[var(--cds-text-secondary)]">{link.description}</span>}
                    </NavigationLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        {item.feature && (
          <NavigationLink link={item.feature} onClick={onNavigate} className={cn("flex min-h-48 flex-col bg-[var(--cds-interactive)] p-5 text-[var(--cds-text-on-color)] hover:bg-[var(--cds-button-primary-hover)]", focus)}>
            {item.feature.overline && <span className="text-xs font-semibold tracking-[0.08em] uppercase">{item.feature.overline}</span>}
            <span className="mt-2 text-xl font-semibold">{item.feature.label}</span>
            <span className="mt-2 text-sm">{item.feature.description}</span>
            <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold">Abrir <ArrowUpRight aria-hidden="true" className="size-4" /></span>
          </NavigationLink>
        )}
      </div>
      {item.footer && (
        <div className="bg-[var(--cds-layer-02)]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 text-sm">
            <p className="text-[var(--cds-text-secondary)]">{item.footer.text}</p>
            <NavigationLink link={item.footer.link} onClick={onNavigate} className={cn("shrink-0 font-semibold text-[var(--cds-link-primary)] hover:underline", panelFocus)}>{item.footer.link.label} <span aria-hidden="true">→</span></NavigationLink>
          </div>
        </div>
      )}
    </div>
  )
}

function MobileNavigation({ items, action, onNavigate, label }: { items: readonly MegaNavigationItem[]; action?: MegaNavigationLink; onNavigate: () => void; label: string }) {
  const Link = React.useContext(LinkContext)
  return (
    <nav aria-label={label} className="flex flex-col">
      {items.map((item) => item.sections?.length ? (
        <details key={item.label} className="group border-b border-[var(--cds-border-subtle-01)]">
          <summary className={cn("flex min-h-14 cursor-pointer list-none items-center justify-between px-4 font-semibold text-[var(--cds-text-primary)] hover:bg-[var(--cds-layer-hover-01)] [&::-webkit-details-marker]:hidden", item.current && "border-l-[3px] border-l-[var(--cds-border-interactive)] bg-[var(--cds-layer-selected-01)] pl-[0.8125rem]", panelFocus)}>
            {item.label}
            <ChevronDown aria-hidden="true" className="size-4 transition-transform duration-[var(--cds-duration-fast-02)] group-open:rotate-180" />
          </summary>
          <div className="bg-[var(--cds-layer-02)] px-4 py-4">
            {item.sections.map((section) => (
              <section key={section.title} className="mb-5 last:mb-0">
                <h3 className="text-xs font-semibold tracking-[0.08em] text-[var(--cds-text-secondary)] uppercase">{section.title}</h3>
                <ul className="mt-2">
                  {section.links.map((link) => <li key={`${link.href}-${link.label}`}><NavigationLink link={link} onClick={onNavigate} className={cn("flex min-h-10 items-center text-sm text-[var(--cds-text-primary)] hover:text-[var(--cds-link-primary)]", panelFocus)} /></li>)}
                </ul>
              </section>
            ))}
            {item.feature && (
              <NavigationLink link={item.feature} onClick={onNavigate} className={cn("mt-3 flex flex-col bg-[var(--cds-interactive)] p-4 text-[var(--cds-text-on-color)] hover:bg-[var(--cds-button-primary-hover)]", focus)}>
                {item.feature.overline && <span className="text-xs font-semibold uppercase tracking-[0.08em]">{item.feature.overline}</span>}
                <span className="mt-1 font-semibold">{item.feature.label}</span>
                <span className="mt-1 text-sm">{item.feature.description}</span>
              </NavigationLink>
            )}
            {item.footer && <NavigationLink link={item.footer.link} onClick={onNavigate} className={cn("mt-3 inline-flex min-h-10 items-center font-semibold text-[var(--cds-link-primary)]", panelFocus)}>{item.footer.link.label} <span aria-hidden="true" className="ml-2">→</span></NavigationLink>}
          </div>
        </details>
      ) : (
        <NavigationLink key={item.label} link={{ label: item.label, href: item.href ?? "#" }} current={item.current} onClick={onNavigate} className={cn("flex min-h-14 items-center border-b border-[var(--cds-border-subtle-01)] px-4 font-semibold text-[var(--cds-text-primary)] hover:bg-[var(--cds-layer-hover-01)] aria-current:border-l-[3px] aria-current:border-l-[var(--cds-border-interactive)] aria-current:bg-[var(--cds-layer-selected-01)] aria-current:pl-[0.8125rem]", panelFocus)} />
      ))}
      {action && <Button asChild size="lg" className="m-4"><Link href={action.href} onClick={onNavigate} {...linkTarget(action)}>{action.label}<ArrowUpRight aria-hidden="true" /></Link></Button>}
    </nav>
  )
}

/**
 * Horizontal Carbon navigation derived from GEMMASOL's data-driven header anatomy. Desktop uses
 * grouped mega panels; below `lg`, the same data becomes a full-width modal menu.
 */
function MegaNavigation({ brand, brandReversed, brandHref, items, action, navigationLabel = "Navegação principal", variant = "dark", className, containerClassName, link: Link = "a" }: MegaNavigationProps) {
  const baseId = React.useId()
  const [openIndex, setOpenIndex] = React.useState<number | null>(null)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [offTop, setOffTop] = React.useState(false)
  const triggers = React.useRef<(HTMLButtonElement | null)[]>([])
  const hoverTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const closeDesktop = React.useCallback(() => {
    clearTimeout(hoverTimer.current)
    setOpenIndex(null)
  }, [])

  React.useEffect(() => {
    if (openIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      const trigger = triggers.current[openIndex]
      closeDesktop()
      trigger?.focus()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [closeDesktop, openIndex])

  React.useEffect(() => () => clearTimeout(hoverTimer.current), [])

  React.useEffect(() => {
    if (variant !== "transparent") return
    const onScroll = () => setOffTop(window.scrollY > 0)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [variant])

  function schedule(index: number | null, delay = 100) {
    clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setOpenIndex(index), delay)
  }

  function openAndFocus(index: number, panelId: string) {
    setOpenIndex(index)
    requestAnimationFrame(() => document.getElementById(panelId)?.querySelector<HTMLAnchorElement>("a[href]")?.focus())
  }

  const lightSurface = variant === "light" || (variant === "transparent" && (offTop || mobileOpen))
  const transparentSurface = variant === "transparent" && !lightSurface
  const brandContent = lightSurface ? brand : (brandReversed ?? brand)
  const barFocus = lightSurface ? panelFocus : focus
  const navigationItemSurface = lightSurface
    ? "text-[var(--cds-text-secondary)] hover:bg-[var(--cds-layer-hover-01)] hover:text-[var(--cds-text-primary)] aria-expanded:bg-[var(--cds-layer-hover-01)] aria-expanded:text-[var(--cds-text-primary)]"
    : transparentSurface
      ? "text-white/85 hover:bg-white/10 hover:text-white aria-expanded:bg-white/10 aria-expanded:text-white"
      : "text-[var(--cds-color-gray-20)] hover:bg-[var(--cds-color-gray-80)] hover:text-[var(--cds-text-on-color)] aria-expanded:bg-[var(--cds-color-gray-80)] aria-expanded:text-[var(--cds-text-on-color)]"
  const currentItemSurface = lightSurface ? "text-[var(--cds-text-primary)]" : "text-[var(--cds-text-on-color)]"

  return (
    <LinkContext.Provider value={Link}>
    <DialogPrimitive.Root open={mobileOpen} onOpenChange={setMobileOpen}>
      <header
        data-slot="carbon-mega-navigation"
        data-surface={lightSurface ? "light" : variant}
        className={cn(
          "top-0 z-40 border-b print:hidden transition-[background-color,border-color,color] duration-[var(--cds-duration-fast-02)]",
          variant === "transparent" ? "fixed inset-x-0" : "sticky",
          lightSurface
            ? "border-[var(--cds-border-subtle-01)] bg-[var(--cds-layer-01)] text-[var(--cds-text-primary)]"
            : transparentSurface
              ? "border-transparent bg-transparent text-white"
              : "border-[var(--cds-color-gray-80)] bg-[var(--cds-color-gray-100)] text-[var(--cds-color-gray-10)]",
          bodyCompact,
          className,
        )}
      >
        <div data-slot="carbon-mega-navigation-container" className={cn("flex h-12 items-stretch", containerClassName)}>
          <Link href={brandHref} className={cn("flex shrink-0 items-center px-0 font-semibold", lightSurface ? "text-[var(--cds-text-primary)]" : "text-white", headingCompact, barFocus)}>{brandContent}</Link>
          <nav aria-label={navigationLabel} className="ml-auto hidden h-12 lg:block" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeDesktop() }}>
            <ul className="flex h-full items-stretch">
              {items.map((item, index) => {
                const panelId = `${baseId}-mega-${index}`
                const open = openIndex === index
                return (
                  <li key={item.label} className="flex" onPointerEnter={(event) => { if (event.pointerType === "mouse" && item.sections?.length) schedule(index, 80) }} onPointerLeave={(event) => { if (event.pointerType === "mouse" && item.sections?.length) schedule(null, 160) }}>
                    {item.sections?.length ? (
                      <>
                        <button
                          ref={(node) => { triggers.current[index] = node }}
                          type="button"
                          aria-expanded={open}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(open ? null : index)}
                          onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); openAndFocus(index, panelId) } }}
                          className={cn("relative flex h-12 items-center gap-1.5 px-4 font-semibold after:absolute after:right-4 after:bottom-0 after:left-4 after:h-0.5 after:scale-x-0 after:bg-[var(--cds-border-interactive)] after:transition-transform aria-expanded:after:scale-x-100", navigationItemSurface, item.current && currentItemSurface, item.current && "after:scale-x-100", barFocus)}
                        >
                          {item.label}<ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-[var(--cds-duration-fast-02)]", open && "rotate-180")} />
                        </button>
                        {open && <MegaPanel id={panelId} item={item} onNavigate={closeDesktop} />}
                      </>
                    ) : (
                      <Link href={item.href ?? "#"} aria-current={item.current ? "page" : undefined} onPointerEnter={() => schedule(null, 80)} className={cn("relative flex h-12 items-center px-4 font-semibold after:absolute after:right-4 after:bottom-0 after:left-4 after:h-0.5 after:scale-x-0 after:bg-[var(--cds-border-interactive)] aria-current:after:scale-x-100", navigationItemSurface, item.current && currentItemSurface, barFocus)}>{item.label}</Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
          {action && <Button asChild className="hidden h-12 lg:inline-flex"><Link href={action.href} {...linkTarget(action)}>{action.label}<ArrowUpRight aria-hidden="true" /></Link></Button>}
          <DialogPrimitive.Trigger asChild>
            <button type="button" aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"} className={cn("ml-auto flex h-12 items-center gap-2 px-4 font-semibold lg:hidden", navigationItemSurface, barFocus)}>
              <span>{mobileOpen ? "Fechar" : "Menu"}</span>{mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          </DialogPrimitive.Trigger>
        </div>
      </header>
      {openIndex !== null && <div aria-hidden="true" data-slot="carbon-mega-navigation-backdrop" className="fixed inset-0 z-30 bg-[var(--cds-overlay)]" onClick={closeDesktop} />}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Content data-slot="carbon-mega-navigation-mobile" aria-describedby={undefined} className="fixed inset-x-0 top-12 bottom-0 z-50 overflow-y-auto bg-[var(--cds-layer-01)] text-[var(--cds-text-primary)] outline-none lg:hidden">
          <DialogPrimitive.Title className="sr-only">Menu</DialogPrimitive.Title>
          <MobileNavigation items={items} action={action} onNavigate={() => setMobileOpen(false)} label={navigationLabel} />
          <DialogPrimitive.Close className="sr-only focus:not-sr-only">Fechar menu</DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
    </LinkContext.Provider>
  )
}

export { MegaNavigation }
export type { MegaNavigationFeature, MegaNavigationItem, MegaNavigationLink, MegaNavigationProps, MegaNavigationSection, MegaNavigationVariant }
