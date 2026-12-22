import type * as React from "react"

/**
 * The Carbon field's classes and ARIA wiring as plain values. No "use client": Server
 * Components (filters, the gallery) can call `controlProps` and read the classes. `field` re-exports them.
 */

export const controlClassName =
  "h-10 w-full min-w-0 border-0 border-b border-[var(--gds-border-strong-01)] bg-[var(--gds-field-02)] px-4 text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)] text-[var(--gds-text-primary)] shadow-none outline-2 outline-offset-[-2px] outline-transparent transition-[background-color,outline-color] duration-[var(--gds-duration-fast-01)] placeholder:text-[var(--gds-text-helper)] hover:bg-[var(--gds-field-hover-02)] focus-visible:outline-[var(--gds-focus)] aria-invalid:outline-[var(--gds-support-error)] disabled:cursor-not-allowed disabled:border-transparent disabled:text-[var(--gds-text-disabled)] disabled:hover:bg-[var(--gds-field-02)] read-only:border-[var(--gds-border-subtle-01)] read-only:bg-transparent"

export const labelClassName =
  "mb-2 inline-block text-[length:var(--gds-label-01-font-size)] leading-[var(--gds-label-01-line-height)] tracking-[var(--gds-label-01-letter-spacing)] text-[var(--gds-text-secondary)]"
export const helperClassName =
  "mt-1 text-[length:var(--gds-helper-text-01-font-size)] leading-[var(--gds-helper-text-01-line-height)]"

export function controlProps(id: string, { error, hint }: { error?: string; hint?: React.ReactNode } = {}) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ")
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
  } as const
}
