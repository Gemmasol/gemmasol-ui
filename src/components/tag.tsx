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
  "inline-flex max-w-full items-center gap-1 px-2 font-sans text-[length:var(--gds-label-01-font-size)] leading-[var(--gds-label-01-line-height)] tracking-[var(--gds-label-01-letter-spacing)] whitespace-nowrap [&_svg]:size-3 [&_svg]:shrink-0",
  {
    variants: {
      type: {
        gray: "bg-[var(--gds-tag-background-gray)] text-[var(--gds-tag-color-gray)]",
        "cool-gray": "bg-[var(--gds-tag-background-cool-gray)] text-[var(--gds-tag-color-cool-gray)]",
        "warm-gray": "bg-[var(--gds-tag-background-warm-gray)] text-[var(--gds-tag-color-warm-gray)]",
        red: "bg-[var(--gds-tag-background-red)] text-[var(--gds-tag-color-red)]",
        magenta: "bg-[var(--gds-tag-background-magenta)] text-[var(--gds-tag-color-magenta)]",
        purple: "bg-[var(--gds-tag-background-purple)] text-[var(--gds-tag-color-purple)]",
        blue: "bg-[var(--gds-tag-background-blue)] text-[var(--gds-tag-color-blue)]",
        cyan: "bg-[var(--gds-tag-background-cyan)] text-[var(--gds-tag-color-cyan)]",
        teal: "bg-[var(--gds-tag-background-teal)] text-[var(--gds-tag-color-teal)]",
        green: "bg-[var(--gds-tag-background-green)] text-[var(--gds-tag-color-green)]",
        // Carbon has no yellow tag; warnings use its yellow palette with dark text (AA).
        yellow: "bg-[var(--gds-color-yellow-20)] text-[var(--gds-color-yellow-80)]",
        outline: "bg-[var(--gds-layer-01)] text-[var(--gds-text-primary)] shadow-[inset_0_0_0_1px_var(--gds-border-strong-01)]",
        // Manchester priorities, filled.
        vermelho: "bg-[var(--gds-color-red-60)] font-semibold text-[var(--gds-text-on-color)]",
        laranja: "bg-[var(--gds-color-orange-40)] font-semibold text-[var(--gds-text-primary)]",
        amarelo: "bg-[var(--gds-color-yellow-30)] font-semibold text-[var(--gds-text-primary)]",
        verde: "bg-[var(--gds-color-green-60)] font-semibold text-[var(--gds-text-on-color)]",
        azul: "bg-[var(--gds-color-blue-60)] font-semibold text-[var(--gds-text-on-color)]",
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
