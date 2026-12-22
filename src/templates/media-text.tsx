import * as React from "react"
import { cn } from "cn"

import { CheckList } from "./check-list.js"
import { SectionHeading } from "./section.js"

type MediaTextProps = {
  media: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  points?: readonly React.ReactNode[]
  actions?: React.ReactNode
  /** `start`: at the left, and above the text on phones. `end`: at the right, and below it. Alternate them when several follow each other. */
  mediaSide?: "start" | "end"
  /** On a blue or dark section. */
  inverse?: boolean
  as?: "h2" | "h3"
  className?: string
}

/** One idea explained beside an image or a product screen. */
function MediaText({ media, title, description, points, actions, mediaSide = "end", inverse = false, as = "h2", className }: MediaTextProps) {
  const picture = <div className="min-w-0 [&_img]:h-auto [&_img]:w-full [&>svg]:h-auto [&>svg]:w-full">{media}</div>
  return (
    <div data-slot="site-media-text" className={cn("grid items-center gap-8 lg:grid-cols-2 lg:gap-16", className)}>
      {mediaSide === "start" && picture}
      <div>
        <SectionHeading as={as} size="sm" title={title} description={description} inverse={inverse} />
        {points && <CheckList items={points} inverse={inverse} className="mt-6" />}
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
      {mediaSide === "end" && picture}
    </div>
  )
}

export { MediaText }
export type { MediaTextProps }
