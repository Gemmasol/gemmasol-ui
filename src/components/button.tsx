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
 */
const focusRing = "focus-visible:shadow-[inset_0_0_0_2px_var(--cds-focus),inset_0_0_0_3px_var(--cds-focus-inset)]"

/** A selected quiet button: a fill and a rule at the foot, so colour is not the only sign. */
const selected =
  "not-disabled:data-selected:bg-[var(--cds-background-selected)] not-disabled:data-selected:text-[var(--cds-text-primary)] data-selected:after:absolute data-selected:after:inset-x-0 data-selected:after:bottom-0 data-selected:after:h-0.5 data-selected:after:bg-[var(--cds-border-interactive)]"
const selectedInverse =
  "not-disabled:data-selected:bg-black/30 not-disabled:data-selected:text-[var(--cds-text-on-color)] data-selected:after:absolute data-selected:after:inset-x-0 data-selected:after:bottom-0 data-selected:after:h-0.5 data-selected:after:bg-[var(--cds-text-on-color)]"

const kinds = {
  primary: `${focusRing} bg-[var(--cds-button-primary)] text-[var(--cds-text-on-color)] hover:bg-[var(--cds-button-primary-hover)] active:bg-[var(--cds-button-primary-active)]`,
  secondary: `${focusRing} bg-[var(--cds-button-secondary)] text-[var(--cds-text-on-color)] hover:bg-[var(--cds-button-secondary-hover)] active:bg-[var(--cds-button-secondary-active)]`,
  soft: `${focusRing} bg-[var(--cds-color-blue-20)] text-[var(--cds-color-blue-70)] hover:bg-[var(--cds-color-blue-30)] hover:text-[var(--cds-color-blue-80)] active:bg-[var(--cds-color-blue-40)] active:text-[var(--cds-color-blue-80)]`,
  tertiary: `${focusRing} border border-[var(--cds-button-tertiary)] bg-transparent text-[var(--cds-button-tertiary)] hover:bg-[var(--cds-button-tertiary-hover)] hover:text-[var(--cds-text-on-color)] active:bg-[var(--cds-button-tertiary-active)] active:text-[var(--cds-text-on-color)] focus-visible:bg-[var(--cds-button-tertiary)] focus-visible:text-[var(--cds-text-on-color)] ${selected}`,
  ghost: `${focusRing} bg-transparent text-[var(--cds-link-primary)] hover:bg-[var(--cds-background-hover)] hover:text-[var(--cds-link-primary-hover)] active:bg-[var(--cds-background-active)] ${selected}`,
  danger: `${focusRing} bg-[var(--cds-button-danger-primary)] text-[var(--cds-text-on-color)] hover:bg-[var(--cds-button-danger-hover)] active:bg-[var(--cds-button-danger-active)]`,
  "danger-tertiary": `${focusRing} border border-[var(--cds-button-danger-secondary)] bg-transparent text-[var(--cds-button-danger-secondary)] hover:bg-[var(--cds-button-danger-hover)] hover:text-[var(--cds-text-on-color)] active:bg-[var(--cds-button-danger-active)] active:text-[var(--cds-text-on-color)]`,
  "danger-ghost": `${focusRing} bg-transparent text-[var(--cds-button-danger-secondary)] hover:bg-[var(--cds-button-danger-hover)] hover:text-[var(--cds-text-on-color)] active:bg-[var(--cds-button-danger-active)] active:text-[var(--cds-text-on-color)]`,
  inverse: `${focusRing} bg-[var(--cds-text-on-color)] text-[var(--cds-color-blue-70)] hover:bg-[var(--cds-color-blue-10)] active:bg-[var(--cds-color-blue-20)]`,
  // Filled when hovered or focused, like tertiary: the blue focus ring then shows on white.
  "inverse-tertiary": `${focusRing} border border-[var(--cds-text-on-color)] bg-transparent text-[var(--cds-text-on-color)] hover:bg-[var(--cds-text-on-color)] hover:text-[var(--cds-color-blue-70)] active:bg-[var(--cds-color-blue-20)] active:text-[var(--cds-color-blue-70)] focus-visible:bg-[var(--cds-text-on-color)] focus-visible:text-[var(--cds-color-blue-70)] ${selectedInverse}`,
  // Darkens on hover: a lighter fill would drop white text on blue 60 below 4.5:1.
  "inverse-ghost": `focus-visible:shadow-[inset_0_0_0_2px_var(--cds-focus-inverse)] bg-transparent text-[var(--cds-text-on-color)] underline-offset-4 hover:bg-black/20 hover:underline active:bg-black/30 ${selectedInverse}`,
} as const

const buttonVariants = cva(
  `group/button relative inline-flex shrink-0 items-center justify-center gap-2 font-sans text-[length:var(--cds-body-compact-01-font-size)] leading-[var(--cds-body-compact-01-line-height)] font-normal whitespace-nowrap select-none transition-colors duration-[var(--cds-duration-fast-01)] ease-[var(--cds-easing-standard-productive)] outline-none disabled:cursor-not-allowed disabled:not-data-loading:border-transparent disabled:not-data-loading:bg-[var(--cds-button-disabled)] disabled:not-data-loading:text-[var(--cds-text-on-color-disabled)] data-loading:pointer-events-none data-loading:[&>svg:not([data-slot=carbon-button-spinner])]:hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
  {
    variants: {
      variant: {
        ...kinds,
        // Aliases of the shadcn names used by the screens.
        default: kinds.primary,
        outline: kinds.tertiary,
        destructive: kinds.danger,
        link: `${focusRing} h-auto bg-transparent p-0 text-[var(--cds-link-primary)] underline-offset-4 hover:text-[var(--cds-link-primary-hover)] hover:underline`,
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
      { variant: ["ghost", "danger-ghost", "link"], className: "disabled:not-data-loading:bg-transparent disabled:not-data-loading:text-[var(--cds-text-disabled)]" },
      { variant: ["inverse-tertiary", "inverse-ghost"], className: "disabled:not-data-loading:bg-transparent disabled:not-data-loading:text-white/50" },
      { variant: "inverse-tertiary", className: "disabled:not-data-loading:border-white/50" },
      { variant: "link", size: ["sm", "md", "lg", "xl", "default", "xs"], className: "h-auto px-0 pt-0" },
    ],
    defaultVariants: { variant: "primary", size: "md" },
  }
)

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
  }

function Spinner() {
  return (
    <svg aria-hidden="true" data-slot="carbon-button-spinner" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 motion-safe:animate-spin">
      <circle cx="8" cy="8" r="6.5" className="opacity-30" />
      <circle cx="8" cy="8" r="6.5" strokeDasharray="40.84" strokeDashoffset="30" />
    </svg>
  )
}

function Button({ className, variant = "primary", size = "md", asChild = false, loading = false, loadingText, selected, disabled, children, ...props }: ButtonProps) {
  const shared = {
    "data-slot": "carbon-button",
    "data-kind": variant,
    "data-size": size,
    "data-selected": selected ? "true" : undefined,
    className: cn(buttonVariants({ variant, size }), className),
  }
  if (asChild) return <Slot.Root {...shared} {...props}>{children}</Slot.Root>
  // `type` is left as the caller gives it: like the shadcn Button, a plain <Button> in a form submits it.
  return (
    <button {...shared} data-loading={loading ? "true" : undefined} aria-busy={loading || undefined} aria-pressed={selected} disabled={disabled || loading} {...props}>
      {loading && <Spinner />}
      {loading && loadingText ? loadingText : children}
    </button>
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
