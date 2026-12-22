"use client"

import * as React from "react"
import { cn } from "cn"
import { Check, ChevronDown } from "lucide-react"
import { Select as SelectPrimitive } from "radix-ui"

import { controlClassName } from "./field.js"

/**
 * Carbon select on Radix (a shadcn-style select instead
 * of the native one). The trigger is a Carbon field; the menu is Carbon's list: 40 px rows, the chosen
 * one marked, a raised shadow.
 *
 * Forms keep working with Server Actions: a hidden input carries `name` and the value, including the
 * empty value ("Sem seguimento"), which Radix itself does not allow on an item.
 */
export type SelectOption = { value: string; label: React.ReactNode; disabled?: boolean }

const EMPTY = "__gemmasol_empty__"
const toItem = (value: string) => (value === "" ? EMPTY : value)
const fromItem = (value: string) => (value === EMPTY ? "" : value)

type SelectProps = {
  id?: string
  name?: string
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Shown when nothing is chosen and no option has the empty value. */
  placeholder?: string
  disabled?: boolean
  required?: boolean
  className?: string
  "aria-label"?: string
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}

function Select({ id, name, options, value, defaultValue, onValueChange, placeholder = "Escolha uma opção", disabled, required, className, ...aria }: SelectProps) {
  const [inner, setInner] = React.useState(defaultValue ?? "")
  const current = value ?? inner
  const hasEmpty = options.some((option) => option.value === "")
  const change = (item: string) => {
    const next = fromItem(item)
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }
  return (
    <>
      {/* "" shows the placeholder again (Radix 2); `required` stays off the hidden native select, which the browser could not focus. */}
      <SelectPrimitive.Root value={current === "" && !hasEmpty ? "" : toItem(current)} onValueChange={change} disabled={disabled}>
        <SelectPrimitive.Trigger
          id={id}
          data-slot="carbon-select"
          aria-required={required || undefined}
          aria-label={aria["aria-label"]}
          aria-invalid={aria["aria-invalid"]}
          aria-describedby={aria["aria-describedby"]}
          className={cn(controlClassName, "flex items-center justify-between gap-2 text-left data-[placeholder]:text-[var(--gds-text-helper)]", className)}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon asChild>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[var(--gds-icon-primary)] transition-transform in-data-[state=open]:rotate-180" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={0}
            data-slot="carbon-select-menu"
            className="z-50 max-h-[min(20rem,var(--radix-select-content-available-height))] min-w-[var(--radix-select-trigger-width)] overflow-hidden bg-[var(--gds-layer-01)] shadow-[0_2px_6px_var(--gds-shadow)]"
          >
            <SelectPrimitive.Viewport>
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={toItem(option.value)}
                  disabled={option.disabled}
                  className="relative flex h-10 cursor-default items-center border-b border-[var(--gds-border-subtle-01)] px-4 pr-10 text-[length:var(--gds-body-compact-01-font-size)] text-[var(--gds-text-secondary)] outline-none select-none last:border-b-0 data-[disabled]:cursor-not-allowed data-[disabled]:text-[var(--gds-text-disabled)] data-[highlighted]:bg-[var(--gds-layer-hover-01)] data-[highlighted]:text-[var(--gds-text-primary)] data-[state=checked]:bg-[var(--gds-layer-selected-01)] data-[state=checked]:text-[var(--gds-text-primary)]"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="absolute right-4">
                    <Check aria-hidden="true" className="size-4" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
      {name && <input type="hidden" name={name} value={current} />}
    </>
  )
}

export { Select }
