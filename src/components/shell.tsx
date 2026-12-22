"use client"

import * as React from "react"
import { cn } from "cn"
import { Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react"
import { Dialog as DialogPrimitive, Slot } from "radix-ui"

import { Tooltip } from "./feedback.js"
import { SIDE_NAV_STORAGE_KEY } from "./side-nav-state.js"

/**
 * Carbon UI shell: a grey 100 header with the product, the centre and the
 * account menu, and a white side navigation where the active item carries a left rule. Below `lg`
 * the navigation moves into a drawer opened from the header's menu button. Header and navigation
 * are hidden in print, so a printed record entry shows the entry alone.
 */

const bodyCompact = "text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)]"
const headingCompact = "text-[length:var(--gds-heading-compact-01-font-size)] leading-[var(--gds-heading-compact-01-line-height)]"
/** Carbon's focus on the dark header: a 2 px white inset ring. */
const headerFocus = "outline-2 outline-offset-[-2px] outline-transparent focus-visible:outline-[var(--gds-focus-inverse)]"

// --- Header --------------------------------------------------------------------------------------

/** The 48 px dark bar. Children sit left to right: menu button, name, then `HeaderActions`. */
function ShellHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="carbon-shell-header"
      className={cn(
        "sticky top-0 z-40 flex h-12 items-stretch border-b border-[var(--gds-color-gray-80)] bg-[var(--gds-color-gray-100)] text-[var(--gds-color-gray-10)] print:hidden",
        bodyCompact,
        className,
      )}
      {...props}
    />
  )
}

/** The product name, usually a link home (`asChild`). */
function HeaderName({ asChild = false, className, ...props }: React.ComponentProps<"a"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a"
  return <Comp data-slot="carbon-shell-name" className={cn("flex shrink-0 items-center px-4 font-semibold text-[var(--gds-color-gray-10)]", headingCompact, headerFocus, className)} {...props} />
}

/** Right-aligned group of header actions. */
function HeaderActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="carbon-shell-actions" className={cn("ml-auto flex items-stretch", className)} {...props} />
}

/**
 * A 48 px action on the dark header; `badge` adds Carbon's dot. An icon-only action needs `aria-label`;
 * one whose content carries text (the account menu) is named by that text instead, so what is seen is
 * what voice control users say (WCAG 2.5.3).
 */
function HeaderGlobalAction({ className, children, badge = false, asChild = false, ...props }: React.ComponentProps<"button"> & { badge?: boolean; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="carbon-shell-action"
      className={cn(
        "relative flex size-12 shrink-0 items-center justify-center text-[var(--gds-color-gray-10)] transition-colors hover:bg-[var(--gds-color-gray-80)] active:bg-[var(--gds-color-gray-70)] aria-expanded:bg-[var(--gds-color-gray-90)] [&_svg:not([class*='size-'])]:size-5",
        headerFocus,
        className,
      )}
      {...(asChild ? {} : { type: "button" as const })}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {badge && <span aria-hidden="true" className="absolute top-2.5 right-2.5 size-2 rounded-full bg-[var(--gds-support-error-inverse)]" />}
    </Comp>
  )
}

/** Search field for the dark header. Put it inside the screen's own `<form role="search">`. */
function HeaderSearch({ label, icon, className, id, ...props }: React.ComponentProps<"input"> & { label: string; icon?: React.ReactNode }) {
  const fallback = React.useId()
  const inputId = id ?? fallback
  return (
    <div data-slot="carbon-shell-search" className={cn("relative flex min-w-0 flex-1 items-stretch", className)}>
      <label htmlFor={inputId} className="sr-only">{label}</label>
      {icon && <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[var(--gds-color-gray-30)] [&_svg]:size-4">{icon}</span>}
      <input
        id={inputId}
        type="search"
        className={cn(
          "w-full min-w-0 border-0 bg-[var(--gds-color-gray-90)] pr-4 text-[var(--gds-color-gray-10)] placeholder:text-[var(--gds-color-gray-50)] hover:bg-[var(--gds-color-gray-80)]",
          icon ? "pl-11" : "pl-4",
          bodyCompact,
          headerFocus,
        )}
        {...props}
      />
    </div>
  )
}

// --- Side navigation -----------------------------------------------------------------------------

/** True inside a collapsed rail: links then show their label as a tooltip. */
const SideNavCollapsed = React.createContext(false)

/**
 * The white side navigation, fixed under the header from `lg` up. Hidden below `lg` (see `SideNavDrawer`).
 * `collapsible` adds the toggle at its foot: collapsed, it is a 48 px rail of icons, each with its label
 * as a tooltip (and still read by screen readers). The choice is kept in the browser
 * (`SIDE_NAV_STORAGE_KEY`); render `SideNavStateScript` before it so the rail does not flicker on load,
 * and offset the content with `lg:in-data-[side-nav=collapsed]:pl-12`.
 */
function SideNav({ className, children, collapsible = false, ...props }: React.ComponentProps<"aside"> & { collapsible?: boolean }) {
  const [collapsed, setCollapsed] = React.useState(false)
  // The script already set the attribute before paint; the state follows it once hydrated.
  React.useEffect(() => {
    if (collapsible) setCollapsed(document.documentElement.dataset.sideNav === "collapsed")
  }, [collapsible])

  function toggle() {
    const next = !collapsed
    setCollapsed(next)
    if (next) document.documentElement.dataset.sideNav = "collapsed"
    else delete document.documentElement.dataset.sideNav
    try {
      localStorage.setItem(SIDE_NAV_STORAGE_KEY, next ? "collapsed" : "expanded")
    } catch {
      // Private windows may refuse storage: the choice then lasts for this page only.
    }
  }

  return (
    <aside
      data-slot="carbon-side-nav"
      className={cn(
        "fixed top-12 bottom-0 left-0 z-30 hidden w-64 flex-col overflow-x-hidden overflow-y-auto border-r border-[var(--gds-border-subtle-01)] bg-[var(--gds-layer-01)] py-4 transition-[width] duration-[var(--gds-duration-moderate-01)] lg:flex print:hidden",
        collapsible && "lg:in-data-[side-nav=collapsed]:w-12",
        className,
      )}
      {...props}
    >
      <SideNavCollapsed.Provider value={collapsible && collapsed}>{children}</SideNavCollapsed.Provider>
      {collapsible && (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={!collapsed}
          className={cn(
            "mt-2 flex h-10 w-full shrink-0 items-center gap-3 overflow-hidden border-t border-[var(--gds-border-subtle-01)] px-4 whitespace-nowrap text-[var(--gds-text-secondary)] hover:bg-[var(--gds-layer-hover-01)] hover:text-[var(--gds-text-primary)] lg:in-data-[side-nav=collapsed]:gap-8 [&_svg]:size-4 [&_svg]:shrink-0",
            "outline-2 outline-offset-[-2px] outline-transparent focus-visible:outline-[var(--gds-focus)]",
            bodyCompact,
          )}
        >
          {collapsed ? <PanelLeftOpen aria-hidden="true" /> : <PanelLeftClose aria-hidden="true" />}
          {collapsed ? "Expandir menu" : "Recolher menu"}
        </button>
      )}
    </aside>
  )
}

function SideNavItems({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="carbon-side-nav-items" className={cn("flex flex-col", className)} {...props} />
}

function SideNavDivider({ className }: { className?: string }) {
  return <li aria-hidden="true" data-slot="carbon-side-nav-divider" className={cn("mx-4 my-2 h-px bg-[var(--gds-border-subtle-01)]", className)} />
}

/**
 * One navigation link. `active` sets `aria-current="page"`, the left rule in Carbon blue and the
 * selected background. Use `asChild` with the framework's link.
 */
function SideNavLink({ asChild = false, active = false, icon, label, className, children, ...props }: React.ComponentProps<"a"> & { asChild?: boolean; active?: boolean; icon?: React.ReactNode; /** Tooltip text in a collapsed rail. */ label?: string }) {
  const Comp = asChild ? Slot.Root : "a"
  const collapsed = React.useContext(SideNavCollapsed)
  const link = (
      <Comp
        data-slot="carbon-side-nav-link"
        data-active={active || undefined}
        aria-current={active ? "page" : undefined}
        className={cn(
          "relative flex h-10 items-center gap-3 overflow-hidden px-4 whitespace-nowrap text-[var(--gds-text-secondary)] lg:in-data-[side-nav=collapsed]:gap-8 transition-colors hover:bg-[var(--gds-layer-hover-01)] hover:text-[var(--gds-text-primary)] lg:h-8 [&_svg]:size-4 [&_svg]:shrink-0",
          "outline-2 outline-offset-[-2px] outline-transparent focus-visible:outline-[var(--gds-focus)]",
          "data-active:bg-[var(--gds-layer-selected-01)] data-active:font-semibold data-active:text-[var(--gds-text-primary)] data-active:before:absolute data-active:before:inset-y-0 data-active:before:left-0 data-active:before:w-[3px] data-active:before:bg-[var(--gds-border-interactive)]",
          bodyCompact,
          className,
        )}
        {...props}
      >
        {icon && <span aria-hidden="true" className="flex">{icon}</span>}
        <Slot.Slottable>{children}</Slot.Slottable>
      </Comp>
  )
  return <li>{collapsed && label ? <Tooltip label={label} side="right">{link}</Tooltip> : link}</li>
}

/**
 * Below `lg`: the header's menu button and the navigation as a modal drawer under the header.
 * Escape, the overlay and following a link close it; focus is trapped while it is open.
 */
function SideNavDrawer({ label = "Menu", openLabel = "Abrir menu", closeLabel = "Fechar menu", className, children }: { label?: string; openLabel?: string; closeLabel?: string; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <HeaderGlobalAction aria-label={openLabel} className={cn("lg:hidden", className)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </HeaderGlobalAction>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 top-12 z-40 bg-[var(--gds-overlay)] lg:hidden" />
        <DialogPrimitive.Content
          data-slot="carbon-side-nav-drawer"
          aria-describedby={undefined}
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a[href]")) setOpen(false)
          }}
          className="fixed top-12 bottom-0 left-0 z-50 flex w-64 max-w-[85vw] flex-col overflow-y-auto border-r border-[var(--gds-border-subtle-01)] bg-[var(--gds-layer-01)] py-4 outline-none lg:hidden"
        >
          <DialogPrimitive.Title className="sr-only">{label}</DialogPrimitive.Title>
          {children}
          <DialogPrimitive.Close className="sr-only mx-4 mt-4 focus:not-sr-only focus:outline-2 focus:outline-[var(--gds-focus)]">{closeLabel}</DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { HeaderActions, HeaderGlobalAction, HeaderName, HeaderSearch, ShellHeader, SideNav, SideNavDivider, SideNavDrawer, SideNavItems, SideNavLink }
