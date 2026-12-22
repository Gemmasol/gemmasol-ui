"use client"

import * as React from "react"
import { cn } from "cn"
import { CircleAlert, Minus, Plus } from "lucide-react"

import { controlClassName, controlProps, helperClassName, labelClassName } from "./field-styles.js"

/**
 * Carbon text fields: a small label above (label-01), a 40 px field on
 * `field-02` (fields sit on white layers in this app) with a bottom border, helper text below; focus is
 * Carbon's 2 px inset outline; an error adds a red outline, an icon in the field and the message.
 *
 * `controlClassName` and `controlProps` keep the names the screens use with raw <input>, <select> and
 * <textarea>, so those controls take Carbon's look by switching the import.
 */

type FieldProps = {
  id: string
  label: React.ReactNode
  hint?: React.ReactNode
  error?: string
  required?: boolean
  className?: string
  children: React.ReactNode
}

/** Label, control, then the error (red) or the hint (grey), as Carbon shows one message at a time. */
function Field({ id, label, hint, error, required, className, children }: FieldProps) {
  return (
    <div data-slot="carbon-field" className={cn("min-w-0", className)}>
      <label htmlFor={id} className={labelClassName}>
        {label}
        {required && <span aria-hidden="true" className="ml-0.5 text-[var(--cds-text-error)]">*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className={cn(helperClassName, "text-[var(--cds-text-error)]")}>{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className={cn(helperClassName, "text-[var(--cds-text-helper)]")}>{hint}</p>
      ) : null}
    </div>
  )
}

/** Keeps the describedby ids valid when Field shows only one of hint and error. */
function shownProps(id: string, error?: string, hint?: React.ReactNode) {
  return controlProps(id, { error, hint: error ? undefined : hint })
}

/** The invalid icon inside a field (Carbon), with room kept for it. */
function InvalidIcon({ show }: { show: boolean }) {
  return show ? <CircleAlert aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[var(--cds-support-error)]" /> : null
}

type TextFieldProps = Omit<FieldProps, "children"> & Omit<React.ComponentProps<"input">, "id"> & { inputClassName?: string }

/** Field with a text input, the common case. Extra props go to the input. */
function TextField({ id, label, hint, error, required, className, inputClassName, ...input }: TextFieldProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <div className="relative">
        <input name={id} required={required} {...input} {...shownProps(id, error, hint)} className={cn(controlClassName, error && "pr-10", inputClassName)} />
        <InvalidIcon show={Boolean(error)} />
      </div>
    </Field>
  )
}

/** A bare Carbon text input (when the label lives elsewhere). */
function TextInput({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="carbon-text-input" {...props} className={cn(controlClassName, className)} />
}

type TextAreaFieldProps = Omit<FieldProps, "children"> & Omit<React.ComponentProps<"textarea">, "id"> & { textareaClassName?: string }

/** Field with a text area: Carbon's multi-line field, same anatomy, height by rows. */
function TextAreaField({ id, label, hint, error, required, className, textareaClassName, rows = 4, ...textarea }: TextAreaFieldProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <textarea name={id} rows={rows} required={required} {...textarea} {...shownProps(id, error, hint)} className={cn(controlClassName, "h-auto min-h-10 resize-y py-[0.6875rem]", textareaClassName)} />
    </Field>
  )
}

function TextArea({ className, rows = 4, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="carbon-text-area" rows={rows} {...props} className={cn(controlClassName, "h-auto min-h-10 resize-y py-[0.6875rem]", className)} />
}

/**
 * Carbon number input: the native input (it submits as is) with − and + steppers. A stepper changes
 * the value through the input itself, so the form and React's onChange see it as if typed.
 */
function NumberInput({ className, decrementLabel = "Diminuir", incrementLabel = "Aumentar", disabled, ...props }: Omit<React.ComponentProps<"input">, "type"> & { decrementLabel?: string; incrementLabel?: string }) {
  const ref = React.useRef<HTMLInputElement>(null)
  const step = (direction: 1 | -1) => {
    const input = ref.current
    if (!input) return
    if (direction === 1) input.stepUp()
    else input.stepDown()
    input.dispatchEvent(new Event("input", { bubbles: true }))
    input.dispatchEvent(new Event("change", { bubbles: true }))
  }
  const stepper = "flex h-10 w-10 shrink-0 items-center justify-center border-b border-[var(--cds-border-strong-01)] bg-[var(--cds-field-02)] text-[var(--cds-icon-primary)] outline-none hover:bg-[var(--cds-field-hover-02)] focus-visible:shadow-[inset_0_0_0_2px_var(--cds-focus)] disabled:cursor-not-allowed disabled:text-[var(--cds-icon-disabled)]"
  return (
    <div data-slot="carbon-number-input" className={cn("flex w-full min-w-0", className)}>
      <input ref={ref} type="number" disabled={disabled} {...props} className={cn(controlClassName, "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none")} />
      <button type="button" tabIndex={-1} disabled={disabled} aria-label={decrementLabel} onClick={() => step(-1)} className={stepper}><Minus aria-hidden="true" className="size-4" /></button>
      <button type="button" tabIndex={-1} disabled={disabled} aria-label={incrementLabel} onClick={() => step(1)} className={stepper}><Plus aria-hidden="true" className="size-4" /></button>
    </div>
  )
}

/**
 * Money input: whole escudos, typed as digits only, with "CVE" after the value. It submits the
 * digits (no spaces), so the server reads a plain integer; the screen shows totals with `formatCve`.
 */
function MoneyInput({ className, onChange, ...props }: Omit<React.ComponentProps<"input">, "type" | "inputMode">) {
  return (
    <div data-slot="carbon-money-input" className={cn("relative w-full min-w-0", className)}>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="off"
        {...props}
        onChange={(event) => {
          const digits = event.currentTarget.value.replace(/\D/g, "").replace(/^0+(?=\d)/, "")
          if (digits !== event.currentTarget.value) event.currentTarget.value = digits
          onChange?.(event)
        }}
        className={cn(controlClassName, "pr-12 text-right tabular-nums")}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[length:var(--cds-body-compact-01-font-size)] text-[var(--cds-text-secondary)]">CVE</span>
    </div>
  )
}

export { Field, MoneyInput, NumberInput, TextArea, TextAreaField, TextField, TextInput }
export { controlClassName, controlProps, helperClassName, labelClassName }
