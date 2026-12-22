"use client"

import * as React from "react"
import { cn } from "cn"
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { DayPicker } from "react-day-picker"
import { pt } from "react-day-picker/locale"

import { dateToDay, dayToDate, dayWithin, formatDay, parseDay, parseTime, timeProblem, timeSlots } from "./date-time.js"
import { controlClassName, Field } from "./field.js"
import { Tag, type TagType } from "./tag.js"
import { RAISED } from "../lib/elevation.js"

/**
 * Carbon combo box, date picker and time input. Each is a Carbon field the user
 * can type in, with a list or a calendar below. A hidden input carries `name` and the value the forms
 * expect (`YYYY-MM-DD`, `HH:MM`, the option's value), so Server Actions receive exactly what the
 * native controls sent before.
 */

const menuClassName = `z-50 overflow-y-auto bg-[var(--gds-layer-01)] ${RAISED} outline-none`
const optionClassName =
  "flex min-h-10 cursor-default items-center gap-3 border-b border-[var(--gds-border-subtle-01)] px-4 py-2 text-[length:var(--gds-body-compact-01-font-size)] text-[var(--gds-text-secondary)] last:border-b-0 aria-selected:bg-[var(--gds-layer-selected-01)] aria-selected:text-[var(--gds-text-primary)] data-[active=true]:bg-[var(--gds-layer-hover-01)] data-[active=true]:text-[var(--gds-text-primary)]"
const plain = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()

export type ComboOption = {
  value: string
  label: string
  /** A code at the right, in monospace ("J06.9"). */
  description?: string
  /** A second line under the label (DCI, form, presentation). */
  detail?: string
  /** Extra words a fixed list is also found by, not shown. */
  keywords?: string
  tags?: { label: string; type?: TagType }[]
  /** Shown but not chosen, with the reason in `detail` or a tag ("Controlo especial"). */
  disabled?: boolean
  /** A heading over the first option of each group ("Favoritos", "Catálogo SIMFAR"). */
  group?: string
}

type ListProps = {
  id: string
  options: ComboOption[]
  active: number
  selected: string
  onPick: (option: ComboOption) => void
  onHover: (index: number) => void
  empty?: React.ReactNode
}

function Listbox({ id, options, active, selected, onPick, onHover, empty }: ListProps) {
  return (
    <ul id={id} role="listbox" className="max-h-72">
      {options.length === 0 && empty && <li role="presentation" className="px-4 py-3 text-[length:var(--gds-body-compact-01-font-size)] text-[var(--gds-text-helper)]">{empty}</li>}
      {options.map((option, index) => (
        <React.Fragment key={option.value}>
          {option.group && option.group !== options[index - 1]?.group && (
            <li role="presentation" className="bg-[var(--gds-layer-accent-01)] px-4 py-1.5 text-[length:var(--gds-label-01-font-size)] font-semibold text-[var(--gds-text-secondary)]">{option.group}</li>
          )}
          <li
            id={`${id}-${index}`}
            role="option"
            aria-selected={option.value === selected}
            aria-disabled={option.disabled || undefined}
            data-active={index === active}
            // Keep focus in the input: choose on mouse down.
            onMouseDown={(event) => {
              event.preventDefault()
              if (!option.disabled) onPick(option)
            }}
            onMouseMove={() => onHover(index)}
            className={cn(optionClassName, option.disabled && "cursor-not-allowed text-[var(--gds-text-disabled)] data-[active=true]:text-[var(--gds-text-disabled)]")}
          >
            <span className="min-w-0 flex-1">
              <span className="block">{option.label}</span>
              {option.detail && <span className={cn("block text-xs", !option.disabled && "text-[var(--gds-text-secondary)]")}>{option.detail}</span>}
            </span>
            {option.tags?.map((tag) => <Tag key={tag.label} type={tag.type} size="sm" className="shrink-0">{tag.label}</Tag>)}
            {option.description && <span className={cn("shrink-0 font-mono text-xs", !option.disabled && "text-[var(--gds-text-secondary)]")}>{option.description}</span>}
          </li>
        </React.Fragment>
      ))}
    </ul>
  )
}

/** Brings an option into the visible part of its list. */
const reveal = (listId: string, index: number) => document.getElementById(`${listId}-${index}`)?.scrollIntoView({ block: "nearest" })

/** Arrow keys, Enter and Escape on a combobox input over a list (ARIA 1.2 combobox pattern). */
function useListKeys(listId: string, count: number, open: boolean, setOpen: (open: boolean) => void, pick: (index: number) => void, cancel: () => void) {
  const [active, setActive] = React.useState(-1)
  React.useEffect(() => setActive(count ? 0 : -1), [count])
  const move = (index: number) => {
    setActive(index)
    reveal(listId, index)
  }
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      if (!open) return setOpen(true)
      move(Math.min(count - 1, active + 1))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      move(Math.max(0, active - 1))
    } else if (event.key === "Enter" && open && active >= 0 && active < count) {
      event.preventDefault()
      pick(active)
    } else if (event.key === "Escape" && open) {
      event.preventDefault()
      cancel()
    }
  }
  return { active, setActive, onKeyDown }
}

// --- ComboBox --------------------------------------------------------------------------------------

type ComboBoxProps = {
  id: string
  name?: string
  /** A fixed list, filtered as the user types (case and accents ignored). */
  options?: ComboOption[]
  /** Or a search: called with the typed text (200 ms after typing stops). With `options`, those are
   * offered while nothing is typed (a doctor's favourites before the catalogue). */
  search?: (query: string) => Promise<ComboOption[]>
  value?: string
  defaultValue?: ComboOption | null
  onValueChange?: (option: ComboOption | null) => void
  placeholder?: string
  emptyText?: string
  disabled?: boolean
  required?: boolean
  className?: string
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}

function ComboBox({ id, name, options, search, defaultValue = null, onValueChange, placeholder, emptyText = "Sem resultados", disabled, required, className, ...aria }: ComboBoxProps) {
  const [selected, setSelected] = React.useState<ComboOption | null>(defaultValue)
  const [query, setQuery] = React.useState(defaultValue?.label ?? "")
  const [open, setOpen] = React.useState(false)
  const [found, setFound] = React.useState<ComboOption[]>([])
  const [loading, setLoading] = React.useState(false)
  const listId = `${id}-list`

  React.useEffect(() => {
    if (!open || !search) return
    if (!query.trim() || query === selected?.label) return setFound([])
    let cancelled = false
    setLoading(true)
    const timer = window.setTimeout(async () => {
      const result = await search(query).catch(() => [])
      if (!cancelled) {
        setFound(result)
        setLoading(false)
      }
    }, 200)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [open, query, search, selected])

  const words = plain(query).split(/\s+/).filter(Boolean)
  const shown = search ? (query.trim() && query !== selected?.label ? found : (options ?? [])) : (options ?? []).filter((option) => query === selected?.label || words.every((word) => plain(`${option.label} ${option.description ?? ""} ${option.keywords ?? ""}`).includes(word)))
  const choose = (option: ComboOption) => {
    if (option.disabled) return
    setSelected(option)
    setQuery(option.label)
    setOpen(false)
    onValueChange?.(option)
  }
  const keys = useListKeys(listId, shown.length, open, setOpen, (index) => choose(shown[index]!), () => {
    setOpen(false)
    setQuery(selected?.label ?? "")
  })
  React.useEffect(() => {
    // Open on the chosen option, so Enter keeps it instead of taking the first of the list.
    const index = open && selected ? shown.findIndex((option) => option.value === selected.value) : -1
    if (index < 0) return
    keys.setActive(index)
    // The list is in the page only after this effect.
    const frame = requestAnimationFrame(() => reveal(listId, index))
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])
  const leave = () => {
    setOpen(false)
    // A fixed list never keeps text that chose nothing: the form would send an empty value under it.
    if (search || selected || !query) return
    const typed = shown.find((option) => plain(option.label) === plain(query.trim()))
    if (typed && !typed.disabled) choose(typed)
    else setQuery("")
  }

  return (
    <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
      <PopoverPrimitive.Anchor asChild>
        <div className={cn("relative", className)}>
          <input
            id={id}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open && keys.active >= 0 ? `${listId}-${keys.active}` : undefined}
            autoComplete="off"
            value={query}
            placeholder={placeholder}
            disabled={disabled}
            required={required && !selected}
            onChange={(event) => {
              setQuery(event.target.value)
              setOpen(true)
              if (selected) {
                setSelected(null)
                onValueChange?.(null)
              }
            }}
            onFocus={() => options && setOpen(true)}
            onBlur={leave}
            onKeyDown={keys.onKeyDown}
            {...aria}
            className={cn(controlClassName, "pr-10")}
          />
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[var(--gds-icon-primary)]" />
        </div>
      </PopoverPrimitive.Anchor>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={0}
          onOpenAutoFocus={(event) => event.preventDefault()}
          onCloseAutoFocus={(event) => event.preventDefault()}
          // The popup is the listbox (ARIA combobox pattern), not a dialog: focus stays in the input.
          role="presentation"
          className={cn(menuClassName, "w-[var(--radix-popover-trigger-width)] max-h-72")}
        >
          {loading ? (
            <p role="status" className="px-4 py-3 text-[length:var(--gds-body-compact-01-font-size)] text-[var(--gds-text-helper)]">A procurar…</p>
          ) : (
            <Listbox id={listId} options={shown} active={keys.active} selected={selected?.value ?? ""} onPick={choose} onHover={keys.setActive} empty={query.trim() ? emptyText : undefined} />
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
      {name && <input type="hidden" name={name} value={selected?.value ?? ""} />}
    </PopoverPrimitive.Root>
  )
}

// --- DatePicker ------------------------------------------------------------------------------------

type DatePickerProps = {
  id: string
  name?: string
  value?: string
  defaultValue?: string
  onValueChange?: (day: string) => void
  /** Inclusive limits, `YYYY-MM-DD`. */
  min?: string
  max?: string
  disabled?: boolean
  required?: boolean
  className?: string
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}

const calendarClassNames = {
  root: "p-3 text-[length:var(--gds-body-compact-01-font-size)] text-[var(--gds-text-primary)]",
  months: "relative",
  month_caption: "flex h-10 items-center justify-center font-semibold capitalize",
  nav: "absolute inset-x-0 top-0 flex h-10 items-center justify-between",
  button_previous: "flex size-10 items-center justify-center text-[var(--gds-icon-primary)] outline-none hover:bg-[var(--gds-layer-hover-01)] focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus)] disabled:text-[var(--gds-icon-disabled)]",
  button_next: "flex size-10 items-center justify-center text-[var(--gds-icon-primary)] outline-none hover:bg-[var(--gds-layer-hover-01)] focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus)] disabled:text-[var(--gds-icon-disabled)]",
  month_grid: "border-collapse",
  weekdays: "flex",
  weekday: "flex size-10 items-center justify-center text-[length:var(--gds-label-01-font-size)] font-normal text-[var(--gds-text-secondary)] capitalize",
  week: "flex",
  day: "size-10 p-0 text-center",
  day_button: "size-10 outline-none hover:bg-[var(--gds-layer-hover-01)] focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus)] disabled:cursor-not-allowed disabled:hover:bg-transparent",
  selected: "[&>button]:bg-[var(--gds-interactive)] [&>button]:font-semibold [&>button]:text-[var(--gds-text-on-color)] [&>button:hover]:bg-[var(--gds-button-primary-hover)]",
  today: "[&>button]:font-semibold [&>button]:text-[var(--gds-link-primary)] [&>button]:shadow-[inset_0_-3px_0_var(--gds-interactive)]",
  outside: "text-[var(--gds-text-helper)]",
  disabled: "text-[var(--gds-text-disabled)]",
  hidden: "invisible",
}

function DatePicker({ id, name, value, defaultValue = "", onValueChange, min, max, disabled, required, className, ...aria }: DatePickerProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const day = value ?? inner
  const [text, setText] = React.useState(day ? formatDay(day) : "")
  const [invalid, setInvalid] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  React.useEffect(() => {
    if (value !== undefined) setText(value ? formatDay(value) : "")
  }, [value])

  const commit = (next: string) => {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }
  const fromText = () => {
    if (!text.trim()) {
      setInvalid(false)
      return commit("")
    }
    const parsed = parseDay(text)
    const ok = Boolean(parsed && dayWithin(parsed, min, max))
    setInvalid(!ok)
    if (ok) {
      setText(formatDay(parsed!))
      commit(parsed!)
    } else commit("")
  }

  return (
    <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
      <div className={cn("relative", className)}>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          placeholder="dd/mm/aaaa"
          value={text}
          disabled={disabled}
          required={required}
          onChange={(event) => setText(event.target.value)}
          onBlur={fromText}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              fromText()
            }
          }}
          {...aria}
          aria-invalid={invalid || aria["aria-invalid"] || undefined}
          className={cn(controlClassName, "pr-12 font-mono")}
        />
        <PopoverPrimitive.Trigger asChild>
          <button type="button" disabled={disabled} aria-label="Abrir calendário" className="absolute top-0 right-0 flex size-10 items-center justify-center text-[var(--gds-icon-primary)] outline-none hover:bg-[var(--gds-field-hover-02)] focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus)] disabled:text-[var(--gds-icon-disabled)]">
            <CalendarDays aria-hidden="true" className="size-4" />
          </button>
        </PopoverPrimitive.Trigger>
      </div>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content align="end" sideOffset={0} className={menuClassName} data-slot="carbon-calendar">
          <DayPicker
            mode="single"
            locale={pt}
            weekStartsOn={1}
            showOutsideDays
            selected={day ? dayToDate(day) : undefined}
            defaultMonth={day ? dayToDate(day) : min ? dayToDate(min) : undefined}
            startMonth={min ? dayToDate(min) : undefined}
            endMonth={max ? dayToDate(max) : undefined}
            disabled={[...(min ? [{ before: dayToDate(min) }] : []), ...(max ? [{ after: dayToDate(max) }] : [])]}
            onSelect={(date) => {
              if (!date) return
              const chosen = dateToDay(date)
              setText(formatDay(chosen))
              setInvalid(false)
              commit(chosen)
              setOpen(false)
            }}
            classNames={calendarClassNames}
            components={{ Chevron: ({ orientation }) => (orientation === "left" ? <ChevronLeft aria-hidden="true" className="size-4" /> : <ChevronRight aria-hidden="true" className="size-4" />) }}
            autoFocus
          />
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
      {name && <input type="hidden" name={name} value={day} />}
    </PopoverPrimitive.Root>
  )
}

// --- TimeInput -------------------------------------------------------------------------------------

type TimeInputProps = {
  id: string
  name?: string
  value?: string
  defaultValue?: string
  onValueChange?: (time: string) => void
  min?: string
  max?: string
  /** Minutes between choices; the services accept 5. */
  step?: number
  disabled?: boolean
  required?: boolean
  className?: string
  "aria-invalid"?: boolean
  "aria-describedby"?: string
  /** Told why a typed time was refused (Portuguese), or null once it is fine. */
  onProblem?: (problem: string | null) => void
}

/** Carbon time input: 24 h, typed ("930" → 09:30) or chosen from the list of slots. */
function TimeInput({ id, name, value, defaultValue = "", onValueChange, min, max, step = 5, disabled, required, className, onProblem, ...aria }: TimeInputProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const time = value ?? inner
  const [text, setText] = React.useState(time)
  const [invalid, setInvalid] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const listId = `${id}-list`
  React.useEffect(() => {
    if (value !== undefined) setText(value)
  }, [value])
  const slots = React.useMemo(() => timeSlots(min ?? "00:00", max ?? "23:55", step).map((slot) => ({ value: slot, label: slot })), [min, max, step])

  const commit = (next: string, problem: string | null) => {
    setInvalid(Boolean(problem))
    onProblem?.(problem)
    if (value === undefined) setInner(problem ? "" : next)
    onValueChange?.(problem ? "" : next)
  }
  const fromText = () => {
    if (!text.trim()) return commit("", null)
    const parsed = parseTime(text)
    if (!parsed) return commit("", "Indique a hora como 09:30.")
    setText(parsed)
    commit(parsed, timeProblem(parsed, { min, max, step }))
  }
  const choose = (option: ComboOption) => {
    setText(option.value)
    setOpen(false)
    commit(option.value, null)
  }
  const keys = useListKeys(listId, slots.length, open, setOpen, (index) => choose(slots[index]!), () => setOpen(false))
  React.useEffect(() => {
    // Open on the current time or the first slot after it.
    if (!open) return
    const index = slots.findIndex((slot) => slot.value >= (time || "08:00"))
    keys.setActive(index < 0 ? 0 : index)
    const frame = requestAnimationFrame(() => reveal(listId, index < 0 ? 0 : index))
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return (
    <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
      <PopoverPrimitive.Anchor asChild>
        <div className={cn("relative", className)}>
          <input
            id={id}
            role="combobox"
            aria-autocomplete="none"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open && keys.active >= 0 ? `${listId}-${keys.active}` : undefined}
            inputMode="numeric"
            autoComplete="off"
            placeholder="hh:mm"
            value={text}
            disabled={disabled}
            required={required}
            onChange={(event) => setText(event.target.value)}
            onBlur={() => {
              setOpen(false)
              fromText()
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !open) {
                event.preventDefault()
                fromText()
                return
              }
              keys.onKeyDown(event)
            }}
            {...aria}
            aria-invalid={invalid || aria["aria-invalid"] || undefined}
            className={cn(controlClassName, "pr-12 font-mono")}
          />
          <button type="button" tabIndex={-1} disabled={disabled} aria-label="Escolher hora" onMouseDown={(event) => event.preventDefault()} onClick={() => setOpen(!open)} className="absolute top-0 right-0 flex size-10 items-center justify-center text-[var(--gds-icon-primary)] outline-none hover:bg-[var(--gds-field-hover-02)] disabled:text-[var(--gds-icon-disabled)]">
            <Clock aria-hidden="true" className="size-4" />
          </button>
        </div>
      </PopoverPrimitive.Anchor>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content align="start" sideOffset={0} onOpenAutoFocus={(event) => event.preventDefault()} onCloseAutoFocus={(event) => event.preventDefault()} className={cn(menuClassName, "w-[var(--radix-popover-trigger-width)] max-h-60")}>
          <Listbox id={listId} options={slots} active={keys.active} selected={time} onPick={choose} onHover={keys.setActive} />
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
      {name && <input type="hidden" name={name} value={time} />}
    </PopoverPrimitive.Root>
  )
}

type DateTimeFieldProps = {
  id: string
  name?: string
  label: React.ReactNode
  timeLabel?: React.ReactNode
  /** `YYYY-MM-DDTHH:MM`, the value a native `datetime-local` used to send. */
  defaultValue?: string
  min?: string
  max?: string
  required?: boolean
  error?: string
  className?: string
}

/**
 * A day and a time chosen together (blocks, absences): a DatePicker and a TimeInput side by side that
 * submit one `YYYY-MM-DDTHH:MM` value under `name`, so actions written for `datetime-local` keep working.
 */
function DateTimeField({ id, name, label, timeLabel = "Hora", defaultValue = "", min, max, required, error, className }: DateTimeFieldProps) {
  const [day, setDay] = React.useState(defaultValue.slice(0, 10))
  const [time, setTime] = React.useState(defaultValue.slice(11, 16))
  const [problem, setProblem] = React.useState<string | null>(null)
  const shown = problem ?? error
  return (
    <fieldset data-slot="carbon-date-time" className={cn("min-w-0", className)}>
      <legend className="sr-only">{label}</legend>
      <div className="grid grid-cols-[minmax(0,1fr)_7rem] gap-2">
        <Field id={`${id}-day`} label={label} required={required}>
          <DatePicker id={`${id}-day`} value={day} onValueChange={setDay} min={min} max={max} required={required} aria-invalid={error ? true : undefined} />
        </Field>
        <Field id={`${id}-time`} label={timeLabel} required={required} error={shown ?? undefined}>
          <TimeInput id={`${id}-time`} value={time} onValueChange={setTime} onProblem={setProblem} required={required} aria-invalid={shown ? true : undefined} aria-describedby={shown ? `${id}-time-error` : undefined} />
        </Field>
      </div>
      {name && <input type="hidden" name={name} value={day && time ? `${day}T${time}` : ""} />}
    </fieldset>
  )
}

export { ComboBox, DatePicker, DateTimeField, TimeInput }
