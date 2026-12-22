"use client"

import * as React from "react"
import { cn } from "cn"
import { EllipsisVertical } from "lucide-react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

import { IconButton, type IconButtonProps } from "./icon-button.js"
import { ListTile } from "./list-tile.js"

/**
 * Carbon's menu on Radix: a list of actions that opens from a button (Carbon's overflow menu). Radix
 * gives the keyboard (arrows, first letter, Escape), returns focus to the button and closes on a
 * choice. Each item is a `ListTile`: an optional icon, the text, an optional description; `danger`
 * turns it red, and red filled while it is highlighted.
 */

type MenuSize = "sm" | "md" | "lg"
const SizeContext = React.createContext<MenuSize>("md")

const DropdownMenu = DropdownMenuPrimitive.Root
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger
const DropdownMenuGroup = DropdownMenuPrimitive.Group

type DropdownMenuContentProps = React.ComponentProps<typeof DropdownMenuPrimitive.Content> & {
  /** Height of the items: 32, 40 (default) or 48 px. */
  size?: MenuSize
}

function DropdownMenuContent({ className, size = "md", align = "end", sideOffset = 0, collisionPadding = 8, ...props }: DropdownMenuContentProps) {
  return (
    <DropdownMenuPrimitive.Portal>
      <SizeContext.Provider value={size}>
        <DropdownMenuPrimitive.Content
          data-slot="carbon-menu"
          align={align}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
          className={cn(
            "z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-40 max-w-80 overflow-y-auto bg-[var(--cds-layer-01)] py-1 shadow-[0_2px_6px_var(--cds-shadow)] outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none",
            className,
          )}
          {...props}
        />
      </SizeContext.Provider>
    </DropdownMenuPrimitive.Portal>
  )
}

type DropdownMenuItemProps = Omit<React.ComponentProps<typeof DropdownMenuPrimitive.Item>, "asChild" | "title"> & {
  /** A 16 px icon before the text, decorative: the text names the action. */
  icon?: React.ReactNode
  /** A second line, for what the action does when its name is not enough. */
  description?: React.ReactNode
  /** After the text: a shortcut, a count. */
  trailing?: React.ReactNode
  /** A destructive action (eliminar, cancelar, revogar). It should ask for confirmation. */
  danger?: boolean
  /** Makes the item a link. */
  href?: string
  /** The framework's link component (Next's `Link`), used with `href`. Default `a`. */
  link?: React.ElementType
}

function DropdownMenuItem({ icon, description, trailing, danger, href, link, className, children, ...props }: DropdownMenuItemProps) {
  const size = React.useContext(SizeContext)
  return (
    <DropdownMenuPrimitive.Item asChild {...props}>
      <ListTile
        as={href ? (link ?? "a") : "div"}
        href={href}
        title={children}
        leading={icon}
        description={description}
        trailing={trailing}
        danger={danger}
        size={size}
        data-slot="carbon-menu-item"
        className={cn(
          "cursor-default outline-2 -outline-offset-2 outline-transparent select-none focus-visible:outline-[var(--cds-focus)]",
          "data-[highlighted]:bg-[var(--cds-layer-hover-01)]",
          "data-danger:data-[highlighted]:bg-[var(--cds-button-danger-primary)] data-danger:data-[highlighted]:text-[var(--cds-text-on-color)] data-danger:data-[highlighted]:**:text-[var(--cds-text-on-color)]",
          className,
        )}
      />
    </DropdownMenuPrimitive.Item>
  )
}

function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return <DropdownMenuPrimitive.Separator data-slot="carbon-menu-separator" className={cn("my-1 h-px bg-[var(--cds-border-subtle-01)]", className)} {...props} />
}

/** A small heading over a group of items. */
function DropdownMenuLabel({ className, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Label>) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="carbon-menu-label"
      className={cn("px-4 pt-2 pb-1 text-[length:var(--cds-label-01-font-size)] text-[var(--cds-text-secondary)]", className)}
      {...props}
    />
  )
}

type OverflowMenuItem = {
  label: string
  icon?: React.ReactNode
  description?: React.ReactNode
  danger?: boolean
  disabled?: boolean
  href?: string
  /** Runs on a click, Enter or Space. The menu closes after it unless it calls `event.preventDefault()`. */
  onSelect?: (event: Event) => void
}

type OverflowMenuProps = {
  items: OverflowMenuItem[]
  /** Names the button and is its tooltip. In a list, say whose actions they are: "Ações de Ana Fortes". */
  label?: string
  /** Size of the button and height of the items. */
  size?: MenuSize
  align?: DropdownMenuContentProps["align"]
  /** The framework's link component, for items with `href`. */
  link?: React.ElementType
  /** Another look for the button, e.g. `inverse-ghost` on a dark surface. */
  variant?: IconButtonProps["variant"]
  className?: string
}

/**
 * The actions of one record, behind a "⋮" button: a table row, a card. Destructive items go last,
 * after a line, which this adds before the first `danger` item.
 */
function OverflowMenu({ items, label = "Ações", size = "md", align = "end", link, variant = "ghost", className }: OverflowMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton
          label={label}
          size={size}
          variant={variant}
          className={cn("data-[state=open]:bg-[var(--cds-layer-01)] data-[state=open]:shadow-[0_2px_6px_var(--cds-shadow)]", className)}
        >
          <EllipsisVertical aria-hidden="true" />
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent size={size} align={align}>
        {items.map((item, index) => (
          <React.Fragment key={`${item.label}-${index}`}>
            {item.danger && index > 0 && !items[index - 1]?.danger && <DropdownMenuSeparator />}
            <DropdownMenuItem
              icon={item.icon}
              description={item.description}
              danger={item.danger}
              disabled={item.disabled}
              href={item.href}
              link={link}
              onSelect={item.onSelect}
            >
              {item.label}
            </DropdownMenuItem>
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  OverflowMenu,
}
export type { DropdownMenuContentProps, DropdownMenuItemProps, OverflowMenuItem, OverflowMenuProps }
