import * as React from "react"
import { cn } from "cn"

/** The page's width and side margins. Every template already sits in one. */
function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="site-container" className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...props} />
}

/** `page` and `layer` alternate down a page; `blue` and `dark` are for one or two sections that must stand out. */
const tones = {
  page: "bg-[var(--gds-background)] text-[var(--gds-text-primary)]",
  layer: "bg-[var(--gds-layer-01)] text-[var(--gds-text-primary)]",
  blue: "bg-[var(--gds-color-blue-100)] text-[var(--gds-text-on-color)]",
  dark: "bg-[var(--gds-color-gray-100)] text-[var(--gds-text-on-color)]",
} as const

type SectionTone = keyof typeof tones
const isInverse = (tone: SectionTone) => tone === "blue" || tone === "dark"

const headingSizes = {
  sm: { title: "text-2xl tracking-[-0.03em] sm:text-3xl", description: "mt-4 text-base leading-7" },
  md: { title: "text-3xl tracking-[-0.04em] sm:text-4xl", description: "mt-4 text-base leading-7 sm:text-lg" },
  lg: { title: "text-4xl tracking-[-0.045em] sm:text-5xl lg:text-6xl lg:leading-[1.05]", description: "mt-6 text-lg leading-8" },
} as const

type SectionHeadingProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** A link or button beside the heading ("Ver todos"); under it when centred. */
  actions?: React.ReactNode
  align?: "start" | "center"
  /** On a blue or dark section. */
  inverse?: boolean
  as?: "h1" | "h2" | "h3"
  /** `sm` inside a section, `lg` for the hero. */
  size?: keyof typeof headingSizes
  headingId?: string
}

function SectionHeading({ title, description, actions, align = "start", inverse = false, as: Heading = "h2", size = "md", headingId, className, ...props }: SectionHeadingProps) {
  const centred = align === "center"
  return (
    <div className={cn("flex flex-wrap justify-between gap-x-8 gap-y-6", centred ? "flex-col items-center text-center" : "items-end", className)} {...props}>
      <div className="max-w-2xl">
        <Heading id={headingId} className={cn("font-semibold text-balance", headingSizes[size].title)}>{title}</Heading>
        {description && <p className={cn("text-pretty", headingSizes[size].description, inverse ? "text-[var(--gds-color-gray-20)]" : "text-[var(--gds-text-secondary)]")}>{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  )
}

type SectionProps = Omit<React.ComponentProps<"section">, "title"> & Pick<SectionHeadingProps, "description" | "actions" | "align"> & {
  /** Names the section; without it, give the section an `aria-label`. */
  title?: React.ReactNode
  tone?: SectionTone
}

/** A band of the page: background, vertical rhythm, heading and content. */
function Section({ title, description, actions, align, tone = "page", className, children, ...props }: SectionProps) {
  const id = React.useId()
  return (
    <section data-slot="site-section" data-tone={tone} aria-labelledby={title ? id : undefined} className={cn("scroll-mt-12 py-16 sm:py-20", tones[tone], className)} {...props}>
      <Container>
        {title && <SectionHeading headingId={id} title={title} description={description} actions={actions} align={align} inverse={isInverse(tone)} />}
        {children && <div className={title ? "mt-10" : undefined}>{children}</div>}
      </Container>
    </section>
  )
}

export { Container, isInverse, Section, SectionHeading, tones }
export type { SectionHeadingProps, SectionProps, SectionTone }
