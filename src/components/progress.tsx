import * as React from "react"
import { cn } from "cn"

type ProgressStepState = "complete" | "incomplete" | "invalid"

type ProgressStep = {
  label: string
  /** A second line under the label (label-01, helper colour). */
  secondaryLabel?: string
  state: ProgressStepState
  /** Carbon's disabled step: greyed out and never a button. */
  disabled?: boolean
}

type ProgressIndicatorProps = Omit<React.ComponentProps<"nav">, "onSelect"> & {
  steps: ProgressStep[]
  /** The step on screen: aria-current and Carbon's current icon (unless invalid). */
  currentIndex: number
  /** With it, every step that is not current or disabled is a button that opens that step. */
  onSelect?: (index: number) => void
  /** The last step onSelect may open (e.g. the furthest one reached); later steps look normal but are not buttons. */
  reachableIndex?: number
}

const stateText: Record<ProgressStepState | "current", string> = {
  complete: " (concluído)",
  invalid: " (por corrigir)",
  current: " (passo atual)",
  incomplete: "",
}

/** Carbon's progress icons, 16 px: outline (incomplete), half-filled (current), check (complete), warning (invalid). */
function StepIcon({ state }: { state: ProgressStepState | "current" }) {
  const common = { width: 16, height: 16, viewBox: "0 0 16 16", "aria-hidden": true, className: "shrink-0" } as const
  if (state === "invalid")
    return (
      <svg {...common} className="shrink-0 fill-[var(--cds-support-error)]">
        <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.6 3h1.2v5H7.4V4ZM8 12.2a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z" />
      </svg>
    )
  if (state === "complete")
    return (
      <svg {...common} className="shrink-0 fill-[var(--cds-interactive)]">
        <path d="M7 10.6 4.5 8.1l.8-.8L7 9l3.7-3.7.8.8L7 10.6Z" />
        <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 13A6 6 0 1 1 8 2a6 6 0 0 1 0 12Z" />
      </svg>
    )
  if (state === "current")
    return (
      <svg {...common} className="shrink-0 fill-[var(--cds-interactive)]">
        <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 13A6 6 0 1 1 8 2a6 6 0 0 1 0 12Z" />
        <path d="M8 4a4 4 0 0 1 0 8V4Z" />
      </svg>
    )
  return (
    <svg {...common} className="shrink-0 fill-[var(--cds-interactive)]">
      <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 13A6 6 0 1 1 8 2a6 6 0 0 1 0 12Z" />
    </svg>
  )
}

/**
 * Carbon progress indicator, horizontal: a line per step (2 px blue when complete or current, 1 px grey
 * otherwise), then the state icon and the label. Below sm only the line and icon show; the label stays
 * for screen readers. Steps are equal columns.
 */
function ProgressIndicator({ steps, currentIndex, onSelect, reachableIndex = Infinity, className, ...props }: ProgressIndicatorProps) {
  return (
    <nav data-slot="carbon-progress" className={className} {...props}>
      <ol className="grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((step, index) => {
          const current = index === currentIndex
          const shown = step.state === "invalid" ? "invalid" : current ? "current" : step.state
          const blue = shown === "current" || shown === "complete"
          const selectable = onSelect && !current && !step.disabled && index <= reachableIndex

          const content = (
            <>
              <span
                aria-hidden="true"
                data-progress-line=""
                className={cn(
                  "block w-full",
                  shown === "invalid" ? "h-0.5 bg-[var(--cds-support-error)]" : blue ? "h-0.5 bg-[var(--cds-interactive)]" : "mt-px h-px bg-[var(--cds-border-subtle-01)]",
                )}
              />
              <span className="mt-2 flex items-start gap-2 pr-2">
                <StepIcon state={shown} />
                <span className="min-w-0">
                  <span
                    className={cn(
                      "hidden truncate text-[length:var(--cds-body-compact-01-font-size)] leading-4 sm:block",
                      step.disabled ? "text-[var(--cds-text-disabled)]" : "text-[var(--cds-text-primary)]",
                      selectable && "group-hover:text-[var(--cds-link-primary-hover)] group-hover:underline",
                    )}
                  >
                    {step.label}
                  </span>
                  {step.secondaryLabel && (
                    <span className="mt-0.5 hidden truncate text-[length:var(--cds-label-01-font-size)] text-[var(--cds-text-helper)] sm:block">
                      {step.secondaryLabel}
                    </span>
                  )}
                  <span className="sr-only">
                    {`Passo ${index + 1}: ${step.label}`}
                    {stateText[shown]}
                  </span>
                </span>
              </span>
            </>
          )

          return (
            <li key={step.label} aria-current={current ? "step" : undefined} className="min-w-0">
              {selectable ? (
                <button
                  type="button"
                  onClick={() => onSelect(index)}
                  className="group block w-full cursor-pointer pb-1 text-left outline-2 outline-offset-[-2px] outline-transparent focus-visible:outline-[var(--cds-focus)]"
                >
                  {content}
                </button>
              ) : (
                <div className={cn("pb-1", step.disabled && "cursor-not-allowed")}>{content}</div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

type StepListItem = { title: string; description?: React.ReactNode }

type StepListProps = Omit<React.ComponentProps<"ol">, "children"> & { steps: StepListItem[] }

/**
 * Vertical steps: an ordered list of what happens next. Each step has its number in a 32 px square, the
 * title (heading-compact-01) and a description (body-01, secondary); a 1 px rule joins the numbers.
 * Informational only: for a flow the visitor moves through, use ProgressIndicator.
 */
function StepList({ steps, className, ...props }: StepListProps) {
  return (
    <ol data-slot="carbon-step-list" className={cn("grid", className)} {...props}>
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4">
          <div className="flex flex-col items-center">
            <span className="flex size-8 shrink-0 items-center justify-center border border-[var(--cds-border-subtle-01)] bg-[var(--cds-layer-01)] text-[length:var(--cds-heading-compact-01-font-size)] font-semibold text-[var(--cds-link-primary)] tabular-nums">
              {index + 1}
            </span>
            {index < steps.length - 1 && <span aria-hidden="true" className="w-px flex-1 bg-[var(--cds-border-strong-01)]" />}
          </div>
          <div className={cn("pt-1.5", index < steps.length - 1 && "pb-6")}>
            <p className="text-[length:var(--cds-heading-compact-01-font-size)] leading-5 font-semibold text-[var(--cds-text-primary)]">{step.title}</p>
            {step.description && (
              <p className="mt-0.5 text-[length:var(--cds-body-01-font-size)] leading-[var(--cds-body-01-line-height)] text-[var(--cds-text-secondary)]">{step.description}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

export { ProgressIndicator, StepList }
export type { ProgressIndicatorProps, ProgressStep, ProgressStepState, StepListItem, StepListProps }
