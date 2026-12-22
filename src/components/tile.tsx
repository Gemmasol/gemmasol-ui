import * as React from "react"
import { cn } from "cn"

/**
 * Carbon tile: a flat white surface on the grey page, 16 px of padding, no
 * border or radius. With `title` it is a `<section>` named by its heading (heading-compact-02),
 * with optional `description` and `actions` on the heading row.
 */
type TileProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  /** Heading level of `title`; h2 by default. */
  as?: "h2" | "h3"
}

function Tile({ title, description, actions, as: Heading = "h2", className, children, ...props }: TileProps) {
  const id = React.useId()
  return (
    <section data-slot="carbon-tile" aria-labelledby={title ? id : undefined} className={cn("bg-[var(--cds-layer-01)] p-4 text-[var(--cds-text-primary)]", className)} {...props}>
      {(title || actions) && (
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            {title && <Heading id={id} className="text-[length:var(--cds-heading-compact-02-font-size)] leading-[var(--cds-heading-compact-02-line-height)] font-semibold">{title}</Heading>}
            {description && <p className="mt-1 text-[length:var(--cds-body-compact-01-font-size)] leading-[var(--cds-body-compact-01-line-height)] text-[var(--cds-text-secondary)]">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  )
}

type GradientTileProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** Buttons and links under the text. */
  actions?: React.ReactNode
  /** Heading level of `title`; h2 by default. */
  as?: "h2" | "h3"
  /** Centred (call to action closing a page) or start-aligned (inside a grid). */
  align?: "center" | "start"
}

/**
 * Gradient tile: the expressive surface for a call to action on the public sites. Carbon blue 60 with a
 * yellow 30 glow from the top right and blue 100 from the bottom left; white text (text-on-color),
 * square like every Carbon layer. The background is a rule in theme.css on its data-slot. One per page
 * at most; working screens use Tile.
 */
function GradientTile({ title, description, actions, as: Heading = "h2", align = "start", className, children, ...props }: GradientTileProps) {
  const id = React.useId()
  return (
    <section
      data-slot="carbon-gradient-tile"
      aria-labelledby={id}
      className={cn(
        "px-6 py-12 text-[var(--cds-text-on-color)] sm:px-12 sm:py-16",
        align === "center" && "text-center",
        className,
      )}
      {...props}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <Heading id={id} className="text-3xl font-semibold tracking-[-0.04em] text-balance sm:text-4xl">{title}</Heading>
        {description && <p className="mt-4 text-lg leading-8 text-[var(--cds-color-blue-20)]">{description}</p>}
        {actions && (
          <div className={cn("mt-8 flex flex-col gap-4 sm:flex-row sm:items-center", align === "center" && "items-center justify-center")}>{actions}</div>
        )}
        {children}
      </div>
    </section>
  )
}

export { GradientTile, Tile }
export type { GradientTileProps, TileProps }
