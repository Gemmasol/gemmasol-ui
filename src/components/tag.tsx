import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/**
 * Carbon tag: a short label, square (Carbon's own tags are pills), in Carbon's
 * tag colours. A colour never carries meaning alone: the text names it.
 *
 * Manchester priorities are filled, high-contrast tags: the most urgent are the loudest.
 * `Badge` keeps the tones the screens already use (neutral, brand, warning, danger).
 */
const tagVariants = cva(
  "inline-flex max-w-full items-center gap-1 px-2 font-sans text-[length:var(--cds-label-01-font-size)] leading-[var(--cds-label-01-line-height)] tracking-[var(--cds-label-01-letter-spacing)] whitespace-nowrap [&_svg]:size-3 [&_svg]:shrink-0",
  {
    variants: {
      type: {
        gray: "bg-[var(--cds-tag-background-gray)] text-[var(--cds-tag-color-gray)]",
        "cool-gray": "bg-[var(--cds-tag-background-cool-gray)] text-[var(--cds-tag-color-cool-gray)]",
        "warm-gray": "bg-[var(--cds-tag-background-warm-gray)] text-[var(--cds-tag-color-warm-gray)]",
        red: "bg-[var(--cds-tag-background-red)] text-[var(--cds-tag-color-red)]",
        magenta: "bg-[var(--cds-tag-background-magenta)] text-[var(--cds-tag-color-magenta)]",
        purple: "bg-[var(--cds-tag-background-purple)] text-[var(--cds-tag-color-purple)]",
        blue: "bg-[var(--cds-tag-background-blue)] text-[var(--cds-tag-color-blue)]",
        cyan: "bg-[var(--cds-tag-background-cyan)] text-[var(--cds-tag-color-cyan)]",
        teal: "bg-[var(--cds-tag-background-teal)] text-[var(--cds-tag-color-teal)]",
        green: "bg-[var(--cds-tag-background-green)] text-[var(--cds-tag-color-green)]",
        // Carbon has no yellow tag; warnings use its yellow palette with dark text (AA).
        yellow: "bg-[var(--cds-color-yellow-20)] text-[var(--cds-color-yellow-80)]",
        outline: "bg-[var(--cds-layer-01)] text-[var(--cds-text-primary)] shadow-[inset_0_0_0_1px_var(--cds-border-strong-01)]",
        // Manchester priorities, filled.
        vermelho: "bg-[var(--cds-color-red-60)] font-semibold text-[var(--cds-text-on-color)]",
        laranja: "bg-[var(--cds-color-orange-40)] font-semibold text-[var(--cds-text-primary)]",
        amarelo: "bg-[var(--cds-color-yellow-30)] font-semibold text-[var(--cds-text-primary)]",
        verde: "bg-[var(--cds-color-green-60)] font-semibold text-[var(--cds-text-on-color)]",
        azul: "bg-[var(--cds-color-blue-60)] font-semibold text-[var(--cds-text-on-color)]",
      },
      size: { sm: "h-[1.125rem]", md: "h-6" },
    },
    defaultVariants: { type: "gray", size: "md" },
  }
)

type TagType = NonNullable<VariantProps<typeof tagVariants>["type"]>

function Tag({ type, size, className, ...props }: React.ComponentProps<"span"> & VariantProps<typeof tagVariants>) {
  return <span data-slot="carbon-tag" data-type={type ?? "gray"} className={cn(tagVariants({ type, size }), className)} {...props} />
}

/** The tag type of a Manchester colour ("amarelo" → filled yellow), or gray for anything else. */
function priorityTagType(colour: string | null | undefined): TagType {
  return colour === "vermelho" || colour === "laranja" || colour === "amarelo" || colour === "verde" || colour === "azul" ? colour : "gray"
}

const badgeTones = { neutral: "gray", brand: "blue", warning: "yellow", danger: "red" } as const satisfies Record<string, TagType>

/** The tones the screens already use, on Carbon tag colours. */
function Badge({ tone, ...props }: React.ComponentProps<"span"> & { tone?: keyof typeof badgeTones | null }) {
  return <Tag type={badgeTones[tone ?? "neutral"]} {...props} />
}

export { Badge, priorityTagType, Tag, tagVariants }
export type { TagType }
