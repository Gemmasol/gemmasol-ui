import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/**
 * Carbon button: flat, square, filled by kind; 40 px by default.
 *
 * - `primary`, `secondary`, `soft`, `tertiary`, `ghost`: from the strongest to the quietest. `soft` is
 *   ours, not Carbon's: a light blue fill between a filled button and an outlined one.
 * - `danger`, `danger-tertiary`, `danger-ghost`: destructive actions.
 * - `inverse`, `inverse-tertiary`, `inverse-ghost`: on a blue or dark surface.
 *
 * The shadcn names are kept as aliases (default → primary, outline → tertiary, destructive → danger).
 *
 * `icon` goes after the text, as in Carbon: the text on the left, the icon on the right edge, also when the
 * button fills the width ("Entrar →").
 */
const focusRing = "focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus),inset_0_0_0_3px_var(--gds-focus-inset)]"

/** A selected quiet button: a fill and a rule at the foot, so colour is not the only sign. */
const selected =
  "not-disabled:data-selected:bg-[var(--gds-background-selected)] not-disabled:data-selected:text-[var(--gds-text-primary)] data-selected:after:absolute data-selected:after:inset-x-0 data-selected:after:bottom-0 data-selected:after:h-0.5 data-selected:after:bg-[var(--gds-border-interactive)]"
const selectedInverse =
  "not-disabled:data-selected:bg-black/30 not-disabled:data-selected:text-[var(--gds-text-on-color)] data-selected:after:absolute data-selected:after:inset-x-0 data-selected:after:bottom-0 data-selected:after:h-0.5 data-selected:after:bg-[var(--gds-text-on-color)]"

const kinds = {
  primary: `${focusRing} bg-[var(--gds-button-primary)] text-[var(--gds-text-on-color)] hover:bg-[var(--gds-button-primary-hover)] active:bg-[var(--gds-button-primary-active)]`,
  secondary: `${focusRing} bg-[var(--gds-button-secondary)] text-[var(--gds-text-on-color)] hover:bg-[var(--gds-button-secondary-hover)] active:bg-[var(--gds-button-secondary-active)]`,
  soft: `${focusRing} bg-[var(--gds-color-blue-20)] text-[var(--gds-color-blue-70)] hover:bg-[var(--gds-color-blue-30)] hover:text-[var(--gds-color-blue-80)] active:bg-[var(--gds-color-blue-40)] active:text-[var(--gds-color-blue-80)]`,
  tertiary: `${focusRing} border border-[var(--gds-button-tertiary)] bg-transparent text-[var(--gds-button-tertiary)] hover:bg-[var(--gds-button-tertiary-hover)] hover:text-[var(--gds-text-on-color)] active:bg-[var(--gds-button-tertiary-active)] active:text-[var(--gds-text-on-color)] focus-visible:bg-[var(--gds-button-tertiary)] focus-visible:text-[var(--gds-text-on-color)] ${selected}`,
  ghost: `${focusRing} bg-transparent text-[var(--gds-link-primary)] hover:bg-[var(--gds-background-hover)] hover:text-[var(--gds-link-primary-hover)] active:bg-[var(--gds-background-active)] ${selected}`,
  danger: `${focusRing} bg-[var(--gds-button-danger-primary)] text-[var(--gds-text-on-color)] hover:bg-[var(--gds-button-danger-hover)] active:bg-[var(--gds-button-danger-active)]`,
  "danger-tertiary": `${focusRing} border border-[var(--gds-button-danger-secondary)] bg-transparent text-[var(--gds-button-danger-secondary)] hover:bg-[var(--gds-button-danger-hover)] hover:text-[var(--gds-text-on-color)] active:bg-[var(--gds-button-danger-active)] active:text-[var(--gds-text-on-color)]`,
  "danger-ghost": `${focusRing} bg-transparent text-[var(--gds-button-danger-secondary)] hover:bg-[var(--gds-button-danger-hover)] hover:text-[var(--gds-text-on-color)] active:bg-[var(--gds-button-danger-active)] active:text-[var(--gds-text-on-color)]`,
  inverse: `${focusRing} bg-[var(--gds-text-on-color)] text-[var(--gds-color-blue-70)] hover:bg-[var(--gds-color-blue-10)] active:bg-[var(--gds-color-blue-20)]`,
  // Filled when hovered or focused, like tertiary: the blue focus ring then shows on white.
  "inverse-tertiary": `${focusRing} border border-[var(--gds-text-on-color)] bg-transparent text-[var(--gds-text-on-color)] hover:bg-[var(--gds-text-on-color)] hover:text-[var(--gds-color-blue-70)] active:bg-[var(--gds-color-blue-20)] active:text-[var(--gds-color-blue-70)] focus-visible:bg-[var(--gds-text-on-color)] focus-visible:text-[var(--gds-color-blue-70)] ${selectedInverse}`,
  // Darkens on hover: a lighter fill would drop white text on blue 60 below 4.5:1.
  "inverse-ghost": `focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus-inverse)] bg-transparent text-[var(--gds-text-on-color)] underline-offset-4 hover:bg-black/20 hover:underline active:bg-black/30 ${selectedInverse}`,
} as const

const buttonVariants = cva(
  `group/button relative inline-flex shrink-0 items-center justify-center gap-2 font-sans text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)] font-normal whitespace-nowrap select-none transition-colors duration-[var(--gds-duration-fast-01)] ease-[var(--gds-easing-standard-productive)] outline-none disabled:cursor-not-allowed disabled:not-data-loading:border-transparent disabled:not-data-loading:bg-[var(--gds-button-disabled)] disabled:not-data-loading:text-[var(--gds-text-on-color-disabled)] data-loading:pointer-events-none data-loading:[&>svg:not([data-slot=carbon-button-spinner])]:hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
  {
    variants: {
      variant: {
        ...kinds,
        // Aliases of the shadcn names used by the screens.
        default: kinds.primary,
        outline: kinds.tertiary,
        destructive: kinds.danger,
        link: `${focusRing} h-auto bg-transparent p-0 text-[var(--gds-link-primary)] underline-offset-4 hover:text-[var(--gds-link-primary-hover)] hover:underline`,
      },
      size: {
        sm: "h-8 px-4",
        md: "h-10 px-4",
        lg: "h-12 px-4",
        // Modal footers: the text sits at the top left (Carbon).
        xl: "h-16 items-start justify-start px-4 pt-4",
        "icon-sm": "size-8 p-0",
        "icon-md": "size-10 p-0",
        "icon-lg": "size-12 p-0",
        // Aliases of the shadcn sizes: 40 px is the default.
        default: "h-10 px-4",
        xs: "h-8 px-3",
        icon: "size-10 p-0",
        "icon-xs": "size-8 p-0",
      },
    },
    compoundVariants: [
      { variant: ["ghost", "danger-ghost", "link"], className: "disabled:not-data-loading:bg-transparent disabled:not-data-loading:text-[var(--gds-text-disabled)]" },
      { variant: ["inverse-tertiary", "inverse-ghost"], className: "disabled:not-data-loading:bg-transparent disabled:not-data-loading:text-white/50" },
      { variant: "inverse-tertiary", className: "disabled:not-data-loading:border-white/50" },
      { variant: "link", size: ["sm", "md", "lg", "xl", "default", "xs"], className: "h-auto px-0 pt-0" },
    ],
    defaultVariants: { variant: "primary", size: "md" },
  }
)

/** An icon component, such as one from lucide-react. */
type ButtonIcon = React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Puts the button's look on its only child, such as the framework's link. `loading` does not apply to it. */
    asChild?: boolean
    /** The action is running: a spinner takes the icon's place and the button cannot be pressed again. */
    loading?: boolean
    /** The text while `loading` ("A guardar…"); the button keeps its own without it. */
    loadingText?: string
    /**
     * On or off, for a view or a filter: tertiary, ghost and their inverse kinds. Leave it out on a button that
     * is not a switch. On a link (`asChild`) it only sets the look: give the link its `aria-current`.
     */
    selected?: boolean
    /**
     * An icon after the text (Carbon puts it on the right). The text moves to the left edge and the icon to the
     * right one; while `loading`, the spinner takes its place. For an icon alone, use `IconButton`.
     */
    icon?: ButtonIcon
  }

function Spinner() {
  return (
    <svg aria-hidden="true" data-slot="carbon-button-spinner" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 motion-safe:animate-spin">
      <circle cx="8" cy="8" r="6.5" className="opacity-30" />
      <circle cx="8" cy="8" r="6.5" strokeDasharray="40.84" strokeDashoffset="30" />
    </svg>
  )
}

function Button({ className, variant = "primary", size = "md", asChild = false, loading = false, loadingText, selected, icon: Icon, disabled, children, ...props }: ButtonProps) {
  const shared = {
    "data-slot": "carbon-button",
    "data-kind": variant,
    "data-size": size,
    "data-selected": selected ? "true" : undefined,
    className: cn(buttonVariants({ variant, size }), Icon && "justify-between text-left", className),
  }
  if (asChild) {
    if (!Icon) return <Slot.Root {...shared} {...props}>{children}</Slot.Root>
    // The icon goes inside the child (the link), after its text.
    return (
      <Slot.Root {...shared} {...props}>
        <Slot.Slottable>{children}</Slot.Slottable>
        <Icon aria-hidden="true" />
      </Slot.Root>
    )
  }
  // `type` is left as the caller gives it: like the shadcn Button, a plain <Button> in a form submits it.
  return (
    <button {...shared} data-loading={loading ? "true" : undefined} aria-busy={loading || undefined} aria-pressed={selected} disabled={disabled || loading} {...props}>
      {loading && !Icon && <Spinner />}
      {loading && loadingText ? loadingText : children}
      {Icon && (loading ? <Spinner /> : <Icon aria-hidden="true" />)}
    </button>
  )
}

export { Button, buttonVariants }
export type { ButtonIcon, ButtonProps }
