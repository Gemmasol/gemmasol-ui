"use client"

import * as React from "react"
import { cn } from "cn"
import { Check, ChevronDown, X } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"


/**
 * Carbon multi-select: a Carbon field that opens a list with a checkbox per option. The
 * list stays open while the user ticks; the field shows how many are chosen in Carbon's selection tag,
 * whose × clears them all, then which. With `max`, the other options are disabled once the limit is
 * reached, and the list says so.
 *
 * Keyboard (ARIA 1.2 select-only combobox): Enter, Space or ↓ open the list; ↑ ↓ move; Enter or Space
 * tick; Escape and Tab close. With `name`, one hidden input per chosen value, as `<select multiple>` sends.
 */
export type MultiSelectOption = {
  value: string
  label: string
  /** A second line under the label. */
  detail?: string
  disabled?: boolean
}

type MultiSelectProps = {
  id: string
  name?: string
  options: MultiSelectOption[]
  value?: string[]
  defaultValue?: string[]
  /** The chosen values in the options' order. */
  onValueChange?: (values: string[]) => void
  /** The most the user may choose. */
  max?: number
  placeholder?: string
  disabled?: boolean
  required?: boolean
  className?: string
  "aria-label"?: string
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}

// The Carbon field (as `controlClassName`) on a box that holds the selection tag and the field's button.
const fieldClassName =
  "relative flex h-10 w-full min-w-0 items-center border-b border-[var(--cds-border-strong-01)] bg-[var(--cds-field-02)] text-[length:var(--cds-body-compact-01-font-size)] leading-[var(--cds-body-compact-01-line-height)] text-[var(--cds-text-primary)] outline-2 outline-offset-[-2px] outline-transparent transition-[background-color,outline-color] duration-[var(--cds-duration-fast-01)] hover:bg-[var(--cds-field-hover-02)] has-[[role=combobox]:focus-visible]:outline-[var(--cds-focus)] has-[[role=combobox][aria-invalid=true]]:outline-[var(--cds-support-error)] has-[[role=combobox]:disabled]:border-transparent has-[[role=combobox]:disabled]:hover:bg-[var(--cds-field-02)]"
const checkboxClassName = "flex size-4 shrink-0 items-center justify-center border border-[var(--cds-icon-primary)] text-[var(--cds-icon-inverse)]"

function MultiSelect({ id, name, options, value, defaultValue = [], onValueChange, max, placeholder = "Escolha uma ou mais opções", disabled, required, className, ...aria }: MultiSelectProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState(-1)
  const [listName, setListName] = React.useState<string>()
  const anchor = React.useRef<HTMLDivElement>(null)
  const field = React.useRef<HTMLButtonElement>(null)
  const listId = `${id}-list`
  const current = value ?? inner
  const chosen = options.filter((option) => current.includes(option.value))
  const full = max !== undefined && chosen.length >= max
  const blocked = (option: MultiSelectOption) => Boolean(option.disabled) || (full && !current.includes(option.value))

  React.useEffect(() => {
    if (open && active >= 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" })
  }, [open, active, listId])

  const toggle = (option: MultiSelectOption) => {
    if (blocked(option)) return
    const next = current.includes(option.value) ? current.filter((item) => item !== option.value) : [...current, option.value]
    const ordered = options.map((item) => item.value).filter((item) => next.includes(item))
    if (value === undefined) setInner(ordered)
    onValueChange?.(ordered)
  }
  const show = (next: boolean) => {
    setOpen(next)
    // The list is named after the field's label (Field gives the label no id).
    if (next) setListName(aria["aria-label"] ?? field.current?.labels?.[0]?.textContent?.replace(/\*$/, "").trim())
    if (next) setActive(Math.max(0, options.findIndex((option) => current.includes(option.value))))
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault()
        show(true)
      }
      return
    }
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActive((index) => Math.min(options.length - 1, index + 1))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActive((index) => Math.max(0, index - 1))
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault()
      setActive(event.key === "Home" ? 0 : options.length - 1)
    } else if ((event.key === "Enter" || event.key === " ") && options[active]) {
      event.preventDefault()
      toggle(options[active])
    } else if (event.key === "Escape") {
      event.preventDefault()
      show(false)
    }
  }

  return (
    <PopoverPrimitive.Root open={open && !disabled} onOpenChange={show}>
      <PopoverPrimitive.Anchor asChild>
        <div ref={anchor} data-slot="carbon-multi-select" className={cn(fieldClassName, className)}>
          {chosen.length > 0 && (
            // Carbon's selection tag: the count, and × to clear every choice.
            <span className={cn("ml-4 inline-flex h-6 shrink-0 items-center pl-2 text-[length:var(--cds-label-01-font-size)] leading-[var(--cds-label-01-line-height)] tracking-[var(--cds-label-01-letter-spacing)] tabular-nums", disabled ? "bg-[var(--cds-layer-01)] text-[var(--cds-text-disabled)] shadow-[inset_0_0_0_1px_var(--cds-border-disabled)]" : "bg-[var(--cds-background-inverse)] text-[var(--cds-text-inverse)]")}>
              {chosen.length}
              <button
                type="button"
                aria-label="Limpar todas as escolhas"
                title="Limpar todas as escolhas"
                disabled={disabled}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  if (value === undefined) setInner([])
                  onValueChange?.([])
                  field.current?.focus()
                }}
                className="flex size-6 items-center justify-center outline-none hover:bg-[var(--cds-background-inverse-hover)] focus-visible:shadow-[inset_0_0_0_2px_var(--cds-focus-inverse)] disabled:cursor-not-allowed disabled:hover:bg-transparent"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </span>
          )}
          <button
            ref={field}
            type="button"
            id={id}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
            aria-required={required || undefined}
            disabled={disabled}
            onClick={() => show(!open)}
            onBlur={() => show(false)}
            onKeyDown={onKeyDown}
            {...aria}
            className={cn("h-full min-w-0 flex-1 truncate bg-transparent pr-10 text-left outline-none disabled:cursor-not-allowed disabled:text-[var(--cds-text-disabled)]", chosen.length ? "pl-2" : "pl-4 text-[var(--cds-text-helper)]")}
          >
            {chosen.length ? chosen.map((option) => option.label).join(", ") : placeholder}
          </button>
          <ChevronDown aria-hidden="true" className={cn("pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[var(--cds-icon-primary)] transition-transform", open && "rotate-180", disabled && "text-[var(--cds-icon-disabled)]")} />
        </div>
      </PopoverPrimitive.Anchor>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={0}
          onOpenAutoFocus={(event) => event.preventDefault()}
          onCloseAutoFocus={(event) => event.preventDefault()}
          // The field toggles the list itself; a press on it is not a press outside.
          onPointerDownOutside={(event) => {
            if (anchor.current?.contains(event.target as Node)) event.preventDefault()
          }}
          role="presentation"
          className="z-50 max-h-72 w-[var(--radix-popover-trigger-width)] overflow-y-auto bg-[var(--cds-layer-01)] shadow-[0_2px_6px_var(--cds-shadow)] outline-none"
        >
          {max !== undefined && (
            <p aria-live="polite" className="border-b border-[var(--cds-border-subtle-01)] px-4 py-2 text-[length:var(--cds-helper-text-01-font-size)] text-[var(--cds-text-helper)]">
              {full ? `Escolheu ${max} de ${max}. Desmarque um para escolher outro.` : `Escolha até ${max}.`}
            </p>
          )}
          <ul id={listId} role="listbox" aria-multiselectable="true" aria-label={listName}>
            {options.map((option, index) => {
              const checked = current.includes(option.value)
              const off = blocked(option)
              return (
                <li
                  key={option.value}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={checked}
                  aria-disabled={off || undefined}
                  data-active={index === active}
                  // Keep focus on the field: tick on mouse down.
                  onMouseDown={(event) => {
                    event.preventDefault()
                    setActive(index)
                    toggle(option)
                  }}
                  onMouseMove={() => setActive(index)}
                  className={cn(
                    "flex min-h-10 cursor-default items-center gap-3 border-b border-[var(--cds-border-subtle-01)] px-4 py-2 text-[length:var(--cds-body-compact-01-font-size)] text-[var(--cds-text-secondary)] last:border-b-0 data-[active=true]:bg-[var(--cds-layer-hover-01)] data-[active=true]:text-[var(--cds-text-primary)]",
                    checked && "text-[var(--cds-text-primary)]",
                    off && "cursor-not-allowed text-[var(--cds-text-disabled)] data-[active=true]:text-[var(--cds-text-disabled)]",
                  )}
                >
                  <span aria-hidden="true" className={cn(checkboxClassName, checked && "bg-[var(--cds-icon-primary)]", off && "border-[var(--cds-icon-disabled)]")}>
                    {checked && <Check className="size-3" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block">{option.label}</span>
                    {option.detail && <span className={cn("block text-xs", !blocked(option) && "text-[var(--cds-text-secondary)]")}>{option.detail}</span>}
                  </span>
                </li>
              )
            })}
          </ul>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
      {name && chosen.map((option) => <input key={option.value} type="hidden" name={name} value={option.value} />)}
    </PopoverPrimitive.Root>
  )
}

export { MultiSelect }
