import * as React from "react"
import { cn } from "cn"
import { ArrowRight } from "lucide-react"

import { Tag } from "../components/tag.js"
import { Skeleton } from "../components/feedback.js"
import { Tile } from "../components/tile.js"
import { CheckList, type CheckListItem } from "./check-list.js"

/*
 * Website cards on `Tile`: it gives the surface, the title, the description and the actions; these add what
 * a public page needs. `aria-labelledby={undefined}` keeps a page full of cards from being a page full of
 * landmarks: their headings are enough to find them.
 */

type CardProps = {
  title: React.ReactNode
  description?: React.ReactNode
  /** With it, the whole card follows its title's link. */
  href?: string
  /** The link component, e.g. Next's `Link`; a plain `<a>` by default. */
  link?: React.ElementType
  /** Heading level of the title. */
  as?: "h2" | "h3"
  className?: string
}

const linked = "relative transition-colors duration-[var(--gds-duration-fast-02)] has-[[data-card-link]:focus-visible]:outline-2 has-[[data-card-link]:focus-visible]:outline-offset-[-2px] has-[[data-card-link]:focus-visible]:outline-[var(--gds-focus)]"

/** One stop with the keyboard, and a name that says where it goes. */
function cardTitle({ title, href, link: Link = "a" }: Pick<CardProps, "title" | "href" | "link">) {
  return href ? <Link href={href} data-card-link="" className="outline-none after:absolute after:inset-0">{title}</Link> : title
}

// --- Grids -----------------------------------------------------------------------------------------

const columnsClass = { 2: "md:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" } as const

/** Cards of one kind, as a list: any card of this file, `Tile`, `StatTile`. */
function CardGrid({ columns = 3, className, children, ...props }: React.ComponentProps<"ul"> & { columns?: keyof typeof columnsClass }) {
  return <ul data-slot="site-card-grid" className={cn("grid gap-4", columnsClass[columns], className)} {...props}>{React.Children.map(children, (child) => child && <li className="min-w-0 *:h-full">{child}</li>)}</ul>
}

/**
 * Tiles of different sizes in one block. Its children are `Tile` and at most one `GradientTile`; size them with
 * `className`: `md:col-span-2` for a wide one, `lg:row-span-2` for a tall one.
 */
function BentoGrid({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="site-bento" className={cn("grid auto-rows-[minmax(12rem,auto)] gap-4 md:grid-cols-2 lg:grid-cols-3", className)} {...props} />
}

// --- Cards -----------------------------------------------------------------------------------------

/** What the product or service does: an icon, a title and a sentence. */
function FeatureCard({ icon, title, description, href, link, className, as = "h3" }: CardProps & { icon?: React.ReactNode }) {
  return (
    <Tile
      as={as}
      aria-labelledby={undefined}
      data-slot="site-feature-card"
      className={cn("flex flex-col p-6", href && linked, href && "hover:bg-[var(--gds-layer-hover-01)]", className)}
      title={<>{icon && <span aria-hidden="true" className="mb-6 block text-[var(--gds-interactive)] [&_svg]:size-8 [&_svg]:stroke-[1.5]">{icon}</span>}{cardTitle({ title, href, link })}</>}
      description={description}
    >
      {href && <ArrowRight aria-hidden="true" className="mt-auto size-5 self-end text-[var(--gds-link-primary)]" />}
    </Tile>
  )
}

const aspects = { video: "aspect-video", square: "aspect-square", portrait: "aspect-[4/5]" } as const

type MediaCardProps = CardProps & {
  /** An `<img>`, Next's `Image`… Its `alt` is empty when the title already says what it shows. */
  media: React.ReactNode
  /** Under the text: `Tag`s, a date, a price. */
  children?: React.ReactNode
  aspect?: keyof typeof aspects
  /** `horizontal`: the image at the left from `sm` up, for one featured item. */
  orientation?: "vertical" | "horizontal"
}

/** An article, a project, a product or a place: an image and what helps to choose it. */
function MediaCard({ media, title, description, children, aspect = "video", orientation = "vertical", href, link, as = "h3", className }: MediaCardProps) {
  const horizontal = orientation === "horizontal"
  return (
    <article data-slot="site-media-card" className={cn("group flex flex-col bg-[var(--gds-layer-01)]", href && linked, horizontal && "sm:flex-row", className)}>
      <div className={cn("flex items-center justify-center overflow-hidden bg-[var(--gds-layer-accent-01)] [&>img]:size-full [&>img]:object-cover [&>svg]:size-full", aspects[aspect], horizontal && "sm:w-1/2 sm:shrink-0")}>{media}</div>
      <Tile as={as} aria-labelledby={undefined} title={cardTitle({ title, href, link })} description={description} className={cn("flex flex-1 flex-col transition-colors", horizontal && "justify-center p-6 sm:p-8 [&_:is(h2,h3)]:text-2xl [&_:is(h2,h3)]:leading-8", href && "group-hover:bg-[var(--gds-layer-hover-01)]")}>
        {children && <div className={cn("flex flex-wrap items-center gap-2 text-xs text-[var(--gds-text-secondary)]", !horizontal && "mt-auto")}>{children}</div>}
      </Tile>
    </article>
  )
}

type SplitImageCardProps = {
  /** A decorative image; use an empty alt when the image repeats the card's message. */
  media: React.ReactNode
  label: string
  icon?: React.ReactNode
  title: string
  description: React.ReactNode
  href: string
  actionLabel?: string
  link?: React.ElementType
  as?: "h2" | "h3"
  className?: string
}

/** A promotional card with text and image in equal halves on wider screens. */
function SplitImageCard({ media, label, icon, title, description, href, actionLabel = "Saiba mais", link: Link = "a", as: Heading = "h3", className }: SplitImageCardProps) {
  return (
    <article data-slot="site-split-image-card" className={cn("relative grid overflow-hidden border border-[var(--gds-border-subtle-01)] bg-[var(--gds-layer-01)] sm:min-h-[26rem] sm:grid-cols-2", linked, className)}>
      <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:p-12">
        <div className="flex items-center gap-3 text-lg text-[var(--gds-text-primary)]">
          {icon && <span aria-hidden="true" className="text-[var(--gds-interactive)] [&_svg]:size-6">{icon}</span>}
          <span>{label}</span>
        </div>
        <Heading className="mt-6 text-2xl leading-tight font-semibold sm:text-3xl">{title}</Heading>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-[var(--gds-text-secondary)]">{description}</p>
        <Link href={href} data-card-link="" className="mt-10 inline-flex w-fit items-center gap-4 text-lg font-semibold text-[var(--gds-link-primary)] outline-none after:absolute after:inset-0 sm:mt-auto sm:pt-8">
          {actionLabel}<span className="sr-only">: {title}</span><ArrowRight aria-hidden="true" className="size-5" />
        </Link>
      </div>
      <div className="relative min-h-56 overflow-hidden bg-[var(--gds-layer-accent-01)] sm:min-h-0 [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover [&_svg]:absolute [&_svg]:inset-0 [&_svg]:size-full">{media}</div>
    </article>
  )
}

/** The loading shape of `SplitImageCard`, including its half-width image. */
function SplitImageCardSkeleton({ className, label = "A carregar cartão" }: { className?: string; label?: string }) {
  return (
    <div role="status" aria-label={label} data-slot="site-split-image-card-skeleton" className={cn("grid overflow-hidden border border-[var(--gds-border-subtle-01)] bg-[var(--gds-layer-01)] sm:min-h-[26rem] sm:grid-cols-2", className)}>
      <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:p-12">
        <div className="flex items-center gap-3"><Skeleton className="size-6" /><Skeleton className="h-6 w-24" /></div>
        <Skeleton className="mt-7 h-8 w-4/5" />
        <div className="mt-5 grid gap-3"><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-11/12" /><Skeleton className="h-5 w-2/3" /></div>
        <Skeleton className="mt-12 h-6 w-32 sm:mt-auto" />
      </div>
      <Skeleton className="min-h-56 sm:min-h-0" />
    </div>
  )
}

const initialsOf = (name: string) => name.split(/\s+/).filter(Boolean).map((part) => part[0]).filter((_, index, all) => index === 0 || index === all.length - 1).join("").toUpperCase()

type PersonCardProps = Omit<MediaCardProps, "media" | "title" | "description" | "orientation"> & { name: string; role?: React.ReactNode; photo?: React.ReactNode }

/** Someone on the team: a `MediaCard` with their photo, or their initials. */
function PersonCard({ name, role, photo, aspect = "square", ...props }: PersonCardProps) {
  return <MediaCard {...props} title={name} description={role} aspect={aspect} media={photo ?? <span aria-hidden="true" className="text-4xl font-semibold text-[var(--gds-text-secondary)]">{initialsOf(name)}</span>} />
}

type TestimonialCardProps = { children: React.ReactNode; name: string; /** Role and organisation. */ role?: React.ReactNode; className?: string }

/** The words of a client. Only real ones, with a name and their permission. */
function TestimonialCard({ children, name, role, className }: TestimonialCardProps) {
  return (
    <Tile data-slot="site-testimonial-card" className={cn("border-l-[3px] border-[var(--gds-interactive)] p-6", className)}>
      <figure className="flex h-full flex-col justify-between gap-8">
        <blockquote className="text-lg leading-7 text-pretty">{children}</blockquote>
        <figcaption className="text-sm"><span className="block font-semibold">{name}</span>{role && <span className="block text-[var(--gds-text-secondary)]">{role}</span>}</figcaption>
      </figure>
    </Tile>
  )
}

type PricingCardProps = Pick<CardProps, "description" | "as" | "className"> & {
  name: React.ReactNode
  /** Already formatted: "2 900 CVE", "Grátis", "Sob consulta". */
  price: React.ReactNode
  /** "por mês + IVA". */
  period?: React.ReactNode
  features: readonly CheckListItem[]
  /** Its button: `primary` on the highlighted plan, `tertiary` on the others. */
  action?: React.ReactNode
  /** The recommended plan: a blue rule on top and a tag. One per group. */
  highlighted?: boolean
  highlightText?: string
}

/** One plan. Put two to four in a `CardGrid`. */
function PricingCard({ name, description, price, period, features, action, highlighted = false, highlightText = "Recomendado", as = "h3", className }: PricingCardProps) {
  return (
    <Tile
      as={as}
      aria-labelledby={undefined}
      data-slot="site-pricing-card"
      title={name}
      description={description}
      actions={highlighted && <Tag type="blue">{highlightText}</Tag>}
      className={cn("flex flex-col border-t-[3px] p-6", highlighted ? "border-[var(--gds-interactive)]" : "border-[var(--gds-border-subtle-01)]", className)}
    >
      <p className="mt-3 text-3xl font-semibold tracking-[-0.03em] tabular-nums">{price}</p>
      {period && <p className="mt-1 text-sm text-[var(--gds-text-secondary)]">{period}</p>}
      <CheckList items={features} className="mt-6 border-t border-[var(--gds-border-subtle-01)] pt-6" />
      {action && <div className="mt-auto pt-8 *:w-full">{action}</div>}
    </Tile>
  )
}

export { BentoGrid, CardGrid, FeatureCard, MediaCard, PersonCard, PricingCard, SplitImageCard, SplitImageCardSkeleton, TestimonialCard, cardTitle, linked }
export type { CardProps, MediaCardProps, PersonCardProps, PricingCardProps, SplitImageCardProps, TestimonialCardProps }
