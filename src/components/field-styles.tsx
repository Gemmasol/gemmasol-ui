import type * as React from "react"

/**
 * The Carbon field's classes and ARIA wiring as plain values. No "use client": Server
 * Components (filters, the gallery) can call `controlProps` and read the classes. `field` re-exports them.
 */

export const controlClassName =
  "h-10 w-full min-w-0 border-0 border-b border-[var(--cds-border-strong-01)] bg-[var(--cds-field-02)] px-4 text-[length:var(--cds-body-compact-01-font-size)] leading-[var(--cds-body-compact-01-line-height)] text-[var(--cds-text-primary)] shadow-none outline-2 outline-offset-[-2px] outline-transparent transition-[background-color,outline-color] duration-[var(--cds-duration-fast-01)] placeholder:text-[var(--cds-text-helper)] hover:bg-[var(--cds-field-hover-02)] focus-visible:outline-[var(--cds-focus)] aria-invalid:outline-[var(--cds-support-error)] disabled:cursor-not-allowed disabled:border-transparent disabled:text-[var(--cds-text-disabled)] disabled:hover:bg-[var(--cds-field-02)] read-only:border-[var(--cds-border-subtle-01)] read-only:bg-transparent"

export const labelClassName =
  "mb-2 inline-block text-[length:var(--cds-label-01-font-size)] leading-[var(--cds-label-01-line-height)] tracking-[var(--cds-label-01-letter-spacing)] text-[var(--cds-text-secondary)]"
export const helperClassName =
  "mt-1 text-[length:var(--cds-helper-text-01-font-size)] leading-[var(--cds-helper-text-01-line-height)]"

export function controlProps(id: string, { error, hint }: { error?: string; hint?: React.ReactNode } = {}) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ")
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
  } as const
}
