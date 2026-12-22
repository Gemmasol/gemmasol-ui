"use client"

import * as React from "react"
import { cn } from "cn"
import { unstable_OneTimePasswordField as OtpPrimitive } from "radix-ui"

import { helperClassName, labelClassName } from "./field-styles.js"

/**
 * A one-time code (SMS or email verification, two-step sign-in): one box per character, on Radix's
 * one-time password field. Typing moves to the next box; Backspace goes back; pasting the whole code,
 * or the phone offering it from an SMS (`autocomplete="one-time-code"`), fills every box. A hidden
 * input sends the code with the form under `name`.
 *
 * Radix still marks the primitive unstable: its API may change in a minor version. Only this file
 * uses it, and `otp-field.test.tsx` covers what apps rely on.
 */

type OtpFieldProps = {
  id: string
  label: React.ReactNode
  /** Where the code was sent, or how long it lasts. */
  hint?: React.ReactNode
  error?: string
  /** Number of characters. Default 6. */
  length?: number
  /** Sent with the form; defaults to `id`. */
  name?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** `numeric` (default) accepts digits and opens the number keyboard; `alphanumeric` accepts letters too. */
  characters?: "numeric" | "alphanumeric"
  /** Submits the form as soon as every box is filled. */
  autoSubmit?: boolean
  onAutoSubmit?: (value: string) => void
  /** Shows dots instead of the characters. */
  masked?: boolean
  disabled?: boolean
  autoFocus?: boolean
  /** Accessible name of each box. Default "Algarismo 1 de 6" (numeric) or "Carácter 1 de 6". */
  boxLabel?: (position: number, length: number) => string
  className?: string
}

function OtpField({
  id,
  label,
  hint,
  error,
  length = 6,
  name,
  characters = "numeric",
  masked = false,
  boxLabel,
  className,
  ...field
}: OtpFieldProps) {
  const labelId = `${id}-label`
  const messageId = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  const nameOf = boxLabel ?? ((position: number, total: number) => `${characters === "numeric" ? "Algarismo" : "Carácter"} ${position} de ${total}`)
  return (
    <div data-slot="carbon-otp-field" className={cn("min-w-0", className)}>
      <label id={labelId} htmlFor={id} className={labelClassName}>{label}</label>
      <OtpPrimitive.Root
        name={name ?? id}
        validationType={characters}
        type={masked ? "password" : "text"}
        aria-labelledby={labelId}
        className="flex gap-2"
        {...field}
      >
        {Array.from({ length }, (_, index) => (
          <OtpPrimitive.Input
            key={index}
            id={index === 0 ? id : undefined}
            index={index}
            aria-label={nameOf(index + 1, length)}
            aria-invalid={error ? true : undefined}
            aria-describedby={messageId}
            className={cn(
              "h-12 w-10 min-w-0 border-0 border-b border-[var(--gds-border-strong-01)] bg-[var(--gds-field-02)] p-0 text-center text-xl font-medium tabular-nums text-[var(--gds-text-primary)] outline-2 outline-offset-[-2px] outline-transparent transition-[background-color,outline-color] duration-[var(--gds-duration-fast-01)] sm:w-12",
              "hover:bg-[var(--gds-field-hover-02)] focus-visible:outline-[var(--gds-focus)] aria-invalid:outline-[var(--gds-support-error)]",
              "disabled:cursor-not-allowed disabled:border-transparent disabled:text-[var(--gds-text-disabled)] disabled:hover:bg-[var(--gds-field-02)]",
            )}
          />
        ))}
        <OtpPrimitive.HiddenInput />
      </OtpPrimitive.Root>
      {error ? (
        <p id={`${id}-error`} className={cn(helperClassName, "text-[var(--gds-text-error)]")}>{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className={cn(helperClassName, "text-[var(--gds-text-helper)]")}>{hint}</p>
      ) : null}
    </div>
  )
}

export { OtpField }
export type { OtpFieldProps }
