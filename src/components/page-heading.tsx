import * as React from "react"
import { cn } from "cn"

type PageHeadingProps = {
  title: string
  as?: "h1" | "h2" | "h3"
  description?: string
  icon?: React.ReactNode
  back?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}

/** Carbon page heading (heading-04) shared by list, detail and form pages; `back` sits above it. */
function PageHeading({ title, as: Heading = "h1", description, icon, back, actions, className }: PageHeadingProps) {
  return (
    <header className={cn("space-y-3", className)}>
      {back}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Heading className="flex items-center gap-3 text-[length:var(--gds-heading-04-font-size)] leading-[var(--gds-heading-04-line-height)] font-normal text-[var(--gds-text-primary)]">
            {icon && <span aria-hidden="true" className="text-[var(--gds-icon-primary)] [&_svg]:size-6">{icon}</span>}
            {title}
          </Heading>
          {description && <p className="mt-1 text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)] text-[var(--gds-text-secondary)]">{description}</p>}
        </div>
        {actions}
      </div>
    </header>
  )
}

export { PageHeading }
export type { PageHeadingProps }
