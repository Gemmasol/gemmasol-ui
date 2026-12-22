import * as React from "react"
import { cn } from "cn"

const heights = { sm: "min-h-8", md: "min-h-10", lg: "min-h-12" } as const

type ListTileProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** What the row is: one line, cut with an ellipsis when it does not fit. */
  title: React.ReactNode
  /** A second line in smaller grey text. */
  description?: React.ReactNode
  /** An icon (16 px, decorative) or an avatar, before the text. */
  leading?: React.ReactNode
  /** What goes after the text: a tag, a shortcut, a button. */
  trailing?: React.ReactNode
  /** A destructive action or record: red text and icon. */
  danger?: boolean
  /** Least height of the row: 32, 40 or 48 px, as Carbon's menus and lists. */
  size?: keyof typeof heights
  /** The element to render: `li` in a list, `a` for a link, a framework link. */
  as?: React.ElementType
  href?: string
}

/**
 * One row of a list or a menu: an optional leading icon, a title, an optional description and
 * something after them. It only lays out and colours the row: the parent gives the behaviour
 * (`OverflowMenu` makes it a menu item, `RecordList` a list item with `as="li"`).
 */
function ListTile({ title, description, leading, trailing, danger = false, size = "md", as: Component = "div", className, ...props }: ListTileProps) {
  return (
    <Component
      data-slot="carbon-list-tile"
      data-danger={danger || undefined}
      className={cn(
        "flex w-full min-w-0 items-center gap-3 px-4 py-1 text-left text-[length:var(--cds-body-compact-01-font-size)] leading-[var(--cds-body-compact-01-line-height)] text-[var(--cds-text-primary)] no-underline",
        "data-danger:text-[var(--cds-text-error)] data-[disabled]:cursor-not-allowed data-[disabled]:text-[var(--cds-text-disabled)]",
        heights[size],
        className,
      )}
      {...props}
    >
      {leading && (
        <span
          data-slot="carbon-list-tile-leading"
          className="flex shrink-0 items-center text-[var(--cds-icon-secondary)] in-data-danger:text-[var(--cds-support-error)] in-data-[disabled]:text-[var(--cds-icon-disabled)] [&_svg]:size-4 [&_svg]:shrink-0"
        >
          {leading}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate">{title}</span>
        {description && (
          <span
            data-slot="carbon-list-tile-description"
            className="block text-[length:var(--cds-helper-text-01-font-size)] text-[var(--cds-text-secondary)] in-data-[disabled]:text-[var(--cds-text-disabled)]"
          >
            {description}
          </span>
        )}
      </span>
      {trailing && <span className="flex shrink-0 items-center gap-2 text-[var(--cds-text-secondary)]">{trailing}</span>}
    </Component>
  )
}

export { ListTile }
export type { ListTileProps }
