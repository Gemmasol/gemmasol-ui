import * as React from "react"
import { cn } from "cn"

import { CheckList } from "./check-list.js"
import { Container, isInverse, SectionHeading, tones, type SectionTone } from "./section.js"

type HeroProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** One main button and at most one other. On `blue`, `dark`, a backdrop or `immersive`, use the inverse kinds. */
  actions?: React.ReactNode
  /** Two to four short reasons, under the buttons. */
  points?: readonly React.ReactNode[]
  /** An image, a video or a product screen beside the text. Not in an `immersive` hero: use `backdrop`. */
  media?: React.ReactNode
  /** An image behind the text, always the full width of the hero, darkened so the text reads. The hero then is dark. */
  backdrop?: React.ReactNode
  /** Tall, with the text at the foot, over the `backdrop` or a blue (grey with `tone="dark"`) that darkens downwards. */
  immersive?: boolean
  align?: "start" | "center"
  tone?: SectionTone
  as?: "h1" | "h2"
}

/** The darkness that keeps white text readable over any picture: under the text, and light where there is none. */
const shades = {
  flat: "bg-black/70",
  immersive: "bg-[linear-gradient(to_top,rgb(0_0_0/0.88),rgb(0_0_0/0.72)_30%,rgb(0_0_0/0.25)_65%,transparent)]",
  // On phones the text takes the whole width; from `lg`, the left.
  immersiveBackdrop: "bg-[linear-gradient(to_top,rgb(0_0_0/0.9),rgb(0_0_0/0.75)_55%,rgb(0_0_0/0.6)_75%,rgb(0_0_0/0.3))] lg:bg-[linear-gradient(to_top,rgb(0_0_0/0.88),rgb(0_0_0/0.72)_25%,rgb(0_0_0/0.25)_60%,transparent),linear-gradient(to_right,rgb(0_0_0/0.65),rgb(0_0_0/0.5)_50%,transparent_85%)]",
} as const

/** The top of a page: what this is, for whom, and the first step. One per page. */
function Hero({ title, description, actions, points, media, backdrop, immersive = false, align = "start", tone = immersive ? "blue" : "layer", as = "h1", className, children, ...props }: HeroProps) {
  const id = React.useId()
  const shownTone = backdrop || (immersive && tone !== "blue") ? "dark" : tone
  const inverse = isInverse(shownTone)
  const beside = immersive ? undefined : media
  const centred = align === "center" && !beside && !immersive
  const shade = immersive ? (backdrop ? shades.immersiveBackdrop : shades.immersive) : backdrop ? shades.flat : undefined
  return (
    <section
      data-slot="site-hero"
      aria-labelledby={id}
      className={cn("relative isolate overflow-hidden", tones[shownTone], immersive && "flex min-h-[min(100svh,44rem)] flex-col justify-end", immersive && !backdrop && (shownTone === "blue" ? "bg-[var(--cds-color-blue-60)]" : "bg-[var(--cds-color-gray-70)]"), className)}
      {...props}
    >
      {backdrop && <div data-slot="site-hero-backdrop" className="absolute inset-0 -z-20 [&_img]:size-full [&_img]:object-cover [&_video]:size-full [&_video]:object-cover [&>svg]:size-full">{backdrop}</div>}
      {shade && <div aria-hidden="true" className={cn("absolute inset-0 -z-10", shade)} />}
      <Container className={immersive ? "pt-24 pb-10" : cn("py-20 sm:py-28", backdrop && "lg:py-40", beside && "grid items-center gap-12 lg:grid-cols-2")}>
        <div className={cn("max-w-2xl", centred && "mx-auto")}>
          <SectionHeading as={as} size="lg" headingId={id} title={title} description={description} align={centred ? "center" : "start"} inverse={inverse} />
          {actions && <div className={cn("mt-8 flex flex-col gap-3 sm:flex-row", centred && "sm:justify-center")}>{actions}</div>}
          {points && <CheckList items={points} inverse={inverse} className={cn("mt-8 sm:flex sm:flex-wrap sm:gap-x-6", centred && "justify-center text-left")} />}
          {children}
        </div>
        {beside && <div className="min-w-0 [&_img]:h-auto [&_img]:w-full [&>svg]:h-auto [&>svg]:w-full">{beside}</div>}
      </Container>
    </section>
  )
}

export { Hero }
export type { HeroProps }
