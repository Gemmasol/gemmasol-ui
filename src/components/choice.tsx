"use client"

import * as React from "react"
import { cn } from "cn"
import { Check, CircleCheck, Minus } from "lucide-react"
import { Checkbox as CheckboxPrimitive, RadioGroup as RadioPrimitive, Switch as SwitchPrimitive } from "radix-ui"

/**
 * Carbon checkbox, radio buttons and toggle on Radix. With `name`, each submits
 * with the form as the native control would ("on" for a checkbox and a toggle, the chosen value for radios).
 * The radio and the toggle keep their round shapes: they are recognised by them (an exception to the square corners, like
 * avatars and colour dots). `RadioTileGroup` is Carbon's radio tile: one choice among a few options
 * that each need more than a short label (a price, a description, a tag).
 */
const choiceLabel = "text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)] text-[var(--gds-text-primary)]"
const focusRing = "outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--gds-focus)]"

type CheckboxProps = Omit<React.ComponentProps<typeof CheckboxPrimitive.Root>, "children"> & { label: React.ReactNode; id: string }

function Checkbox({ label, id, className, ...props }: CheckboxProps) {
  return (
    <div className={cn("flex items-start gap-2", className)}>
      <CheckboxPrimitive.Root
        id={id}
        data-slot="carbon-checkbox"
        {...props}
        className={cn("mt-px flex size-4 shrink-0 items-center justify-center border border-[var(--gds-icon-primary)] bg-transparent text-[var(--gds-icon-inverse)] disabled:cursor-not-allowed disabled:border-[var(--gds-icon-disabled)] data-[state=checked]:bg-[var(--gds-icon-primary)] data-[state=indeterminate]:bg-[var(--gds-icon-primary)]", focusRing)}
      >
        <CheckboxPrimitive.Indicator>
          {props.checked === "indeterminate" ? <Minus aria-hidden="true" className="size-3" strokeWidth={3} /> : <Check aria-hidden="true" className="size-3" strokeWidth={3} />}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      <label htmlFor={id} className={cn(choiceLabel, props.disabled && "text-[var(--gds-text-disabled)]")}>{label}</label>
    </div>
  )
}

type RadioGroupProps = Omit<React.ComponentProps<typeof RadioPrimitive.Root>, "children"> & {
  legend: React.ReactNode
  options: { value: string; label: React.ReactNode; disabled?: boolean }[]
  /** Carbon lays radios side by side; vertical when there are many or long labels. */
  orientation?: "horizontal" | "vertical"
}

function RadioGroup({ legend, options, orientation = "horizontal", className, id, ...props }: RadioGroupProps) {
  const base = React.useId()
  const name = id ?? base
  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend className="mb-2 text-[length:var(--gds-label-01-font-size)] leading-[var(--gds-label-01-line-height)] tracking-[var(--gds-label-01-letter-spacing)] text-[var(--gds-text-secondary)]">{legend}</legend>
      <RadioPrimitive.Root data-slot="carbon-radio-group" orientation={orientation} {...props} className={cn("flex gap-x-4 gap-y-2", orientation === "vertical" ? "flex-col" : "flex-wrap")}>
        {options.map((option) => (
          <div key={option.value} className="flex items-center gap-2">
            <RadioPrimitive.Item
              id={`${name}-${option.value}`}
              value={option.value}
              disabled={option.disabled}
              className={cn("flex size-[1.125rem] shrink-0 items-center justify-center rounded-full border border-[var(--gds-icon-primary)] disabled:cursor-not-allowed disabled:border-[var(--gds-icon-disabled)]", focusRing)}
            >
              <RadioPrimitive.Indicator className="size-2 rounded-full bg-[var(--gds-icon-primary)]" />
            </RadioPrimitive.Item>
            <label htmlFor={`${name}-${option.value}`} className={cn(choiceLabel, option.disabled && "text-[var(--gds-text-disabled)]")}>{option.label}</label>
          </div>
        ))}
      </RadioPrimitive.Root>
    </fieldset>
  )
}

type RadioTileOption = {
  value: string
  /** The tile's name: its accessible name, so keep it short (a tag such as "Recomendado" may follow). */
  label: React.ReactNode
  /** Lines under the name: price, what it includes, who it is for. Read as the tile's description. */
  description?: React.ReactNode
  disabled?: boolean
}

type RadioTileGroupProps = Omit<React.ComponentProps<typeof RadioPrimitive.Root>, "children"> & {
  legend: React.ReactNode
  options: RadioTileOption[]
  /** Tiles per row from the small breakpoint up. */
  columns?: 1 | 2
  /** Marks every tile with the error border; the caller shows the message and points aria-describedby at it. */
  invalid?: boolean
}

/**
 * Carbon radio tile on Radix: the whole tile is the radio, the chosen one has a strong 2 px border and a
 * check. With `name` it submits the chosen value like native radios. `id` goes on the group, so a form can
 * move focus to it after an error.
 */
function RadioTileGroup({ legend, options, columns = 1, invalid = false, className, id, ...props }: RadioTileGroupProps) {
  const base = React.useId()
  const prefix = id ?? base
  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend id={`${prefix}-legend`} className="mb-2 text-[length:var(--gds-label-01-font-size)] leading-[var(--gds-label-01-line-height)] tracking-[var(--gds-label-01-letter-spacing)] text-[var(--gds-text-secondary)]">{legend}</legend>
      <RadioPrimitive.Root
        id={id}
        data-slot="carbon-radio-tile-group"
        aria-labelledby={`${prefix}-legend`}
        aria-invalid={invalid || undefined}
        {...props}
        className={cn("grid gap-2", columns === 2 && "sm:grid-cols-2")}
      >
        {options.map((option) => {
          const labelId = `${prefix}-${option.value}-label`
          const descriptionId = `${prefix}-${option.value}-description`
          return (
            <RadioPrimitive.Item
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              data-invalid={invalid ? "" : undefined}
              aria-labelledby={labelId}
              aria-describedby={option.description ? descriptionId : undefined}
              className={cn(
                "group flex w-full items-start justify-between gap-3 border border-[var(--gds-border-subtle-01)] bg-[var(--gds-layer-01)] p-4 text-left text-[var(--gds-text-primary)] transition-colors duration-[var(--gds-duration-fast-01)] hover:bg-[var(--gds-layer-hover-01)] disabled:cursor-not-allowed disabled:text-[var(--gds-text-disabled)] disabled:hover:bg-[var(--gds-layer-01)] data-[invalid]:border-[var(--gds-support-error)] data-[state=checked]:border-[var(--gds-border-inverse)] data-[state=checked]:shadow-[inset_0_0_0_1px_var(--gds-border-inverse)]",
                "outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--gds-focus)]",
              )}
            >
              <span className="min-w-0">
                <span id={labelId} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[length:var(--gds-heading-compact-01-font-size)] leading-[var(--gds-heading-compact-01-line-height)] font-semibold">{option.label}</span>
                {option.description && (
                  <span id={descriptionId} className="mt-1 block text-[length:var(--gds-helper-text-01-font-size)] leading-[var(--gds-helper-text-01-line-height)] text-[var(--gds-text-secondary)] group-disabled:text-[var(--gds-text-disabled)]">{option.description}</span>
                )}
              </span>
              <span aria-hidden="true" className="mt-0.5 size-4 shrink-0 rounded-full border border-[var(--gds-icon-secondary)] group-data-[state=checked]:hidden" />
              <RadioPrimitive.Indicator asChild>
                <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 fill-[var(--gds-icon-primary)] text-[var(--gds-icon-inverse)]" />
              </RadioPrimitive.Indicator>
            </RadioPrimitive.Item>
          )
        })}
      </RadioPrimitive.Root>
    </fieldset>
  )
}

type ToggleProps = Omit<React.ComponentProps<typeof SwitchPrimitive.Root>, "children"> & { label: React.ReactNode; id: string; onText?: string; offText?: string }

/** Carbon toggle: the label above, the switch and its state text ("Sim"/"Não") beside it. */
function Toggle({ label, id, onText = "Sim", offText = "Não", className, ...props }: ToggleProps) {
  const [on, setOn] = React.useState(props.defaultChecked ?? false)
  const checked = props.checked ?? on
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-2 block text-[length:var(--gds-label-01-font-size)] leading-[var(--gds-label-01-line-height)] tracking-[var(--gds-label-01-letter-spacing)] text-[var(--gds-text-secondary)]">{label}</label>
      <div className="flex items-center gap-2">
        <SwitchPrimitive.Root
          id={id}
          data-slot="carbon-toggle"
          {...props}
          onCheckedChange={(value) => {
            setOn(value)
            props.onCheckedChange?.(value)
          }}
          className={cn("relative h-6 w-12 shrink-0 rounded-full bg-[var(--gds-toggle-off,var(--gds-border-strong-01))] transition-colors duration-[var(--gds-duration-fast-01)] disabled:cursor-not-allowed disabled:bg-[var(--gds-button-disabled)] data-[state=checked]:bg-[var(--gds-support-success)]", focusRing)}
        >
          <SwitchPrimitive.Thumb className="block size-[1.125rem] translate-x-[3px] rounded-full bg-[var(--gds-icon-on-color)] transition-transform duration-[var(--gds-duration-fast-01)] data-[state=checked]:translate-x-[27px]" />
        </SwitchPrimitive.Root>
        <span aria-hidden="true" className={choiceLabel}>{checked ? onText : offText}</span>
      </div>
    </div>
  )
}

export { Checkbox, RadioGroup, RadioTileGroup, Toggle }
export type { RadioTileOption }
