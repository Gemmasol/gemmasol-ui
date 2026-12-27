"use client"

import * as React from "react"
import { cn } from "cn"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { addDays, dateToDay, dayToDate, dayWithin, weekDays } from "./date-time.js"
import { labelClassName } from "./field-styles.js"
import { IconButton } from "./icon-button.js"

/**
 * One week in view, to choose a day of it (an appointment's day): the month above, arrows to the
 * weeks before and after, and the days as one row of radio buttons. The arrow keys move from day to
 * day, into the next or previous week too; Page Up and Page Down move a week. With `name`, the form
 * sends the day as `YYYY-MM-DD`, like `DatePicker`.
 */

const WEEKDAYS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"]
const SHORT_WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"]
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]

const monthOf = (day: string) => Number(day.slice(5, 7)) - 1
/** "segunda-feira, 21 de dezembro de 2026". */
const spoken = (day: string) => `${WEEKDAYS[dayToDate(day).getDay()]}, ${Number(day.slice(8))} de ${MONTHS[monthOf(day)]} de ${day.slice(0, 4)}`

type WeekDayPickerProps = {
  id?: string
  /** What the day is for ("Dia da consulta"). Always the group's name; shown unless `hideLabel`. */
  label: string
  /** Hide the label when the screen already says it, as a heading over the picker. */
  hideLabel?: boolean
  name?: string
  /** The chosen day, `YYYY-MM-DD`; with `onValueChange`, the picker is controlled. */
  value?: string
  defaultValue?: string
  onValueChange?: (day: string) => void
  /** Inclusive limits, `YYYY-MM-DD`. The arrows stop at the weeks that hold them. */
  min?: string
  max?: string
  /** Days shown but not chosen: closed, or fully booked. */
  isDayDisabled?: (day: string) => boolean
  /** Monday (1) by default, as in Cabo Verde and Portugal; Sunday (0). */
  weekStartsOn?: 0 | 1
  /** Today, `YYYY-MM-DD`; the device's day by default. Pass it from the server to render the same week there. */
  today?: string
  required?: boolean
  disabled?: boolean
  className?: string
}

function WeekDayPicker({ id, label, hideLabel, name, value, defaultValue = "", onValueChange, min, max, isDayDisabled, weekStartsOn = 1, today: todayProp, required, disabled, className }: WeekDayPickerProps) {
  const base = React.useId()
  const groupId = id ?? base
  const [today] = React.useState(() => todayProp ?? dateToDay(new Date()))
  const [inner, setInner] = React.useState(defaultValue)
  const chosen = value ?? inner
  const [shown, setShown] = React.useState(() => chosen || today)
  const days = weekDays(shown, weekStartsOn)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const focusNext = React.useRef<string | null>(null)

  // A day chosen outside the week in view brings its week into view.
  React.useEffect(() => {
    if (chosen) setShown((current) => (weekDays(current, weekStartsOn).includes(chosen) ? current : chosen))
  }, [chosen, weekStartsOn])
  React.useEffect(() => {
    if (focusNext.current === null) return
    refs.current[days.indexOf(focusNext.current)]?.focus()
    focusNext.current = null
  })

  const unavailable = (day: string) => Boolean(disabled || !dayWithin(day, min, max) || isDayDisabled?.(day))
  const choose = (day: string) => {
    if (unavailable(day)) return
    if (value === undefined) setInner(day)
    onValueChange?.(day)
  }
  /** From `day`, the first day that can be chosen going `step` days at a time, within a year. */
  const reachable = (day: string, step: number) => {
    for (let next = day, count = 0; count < 366; next = addDays(next, step), count++) {
      if ((min && next < min) || (max && next > max)) return null
      if (!unavailable(next)) return next
    }
    return null
  }
  const go = (day: string | null) => {
    if (!day) return
    focusNext.current = day
    setShown(day)
    choose(day)
  }

  const onKeyDown = (event: React.KeyboardEvent, day: string) => {
    const moves: Record<string, () => string | null> = {
      ArrowRight: () => reachable(addDays(day, 1), 1),
      ArrowDown: () => reachable(addDays(day, 1), 1),
      ArrowLeft: () => reachable(addDays(day, -1), -1),
      ArrowUp: () => reachable(addDays(day, -1), -1),
      PageDown: () => reachable(addDays(day, 7), 1),
      PageUp: () => reachable(addDays(day, -7), -1),
      Home: () => days.find((each) => !unavailable(each)) ?? null,
      End: () => [...days].reverse().find((each) => !unavailable(each)) ?? null,
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    go(move())
  }

  // One day takes Tab: the chosen one, else today, else the first that can be chosen.
  const tabbable = [chosen, today].find((day) => days.includes(day) && !unavailable(day)) ?? days.find((day) => !unavailable(day))
  const month = monthOf(days[3]!)
  const year = days[3]!.slice(0, 4)
  const heading = `${MONTHS[month]!.replace(/^./, (letter) => letter.toUpperCase())} de ${year}`

  return (
    <fieldset data-slot="carbon-week-day-picker" className={cn("min-w-0", className)}>
      <legend id={`${groupId}-label`} className={cn(labelClassName, hideLabel && "sr-only")}>
        {label}
        {required && <span aria-hidden="true" className="ml-0.5 text-[var(--gds-text-error)]">*</span>}
      </legend>
      <div className="flex items-center justify-between gap-2">
        <p aria-live="polite" className="text-[length:var(--gds-heading-compact-02-font-size)] font-semibold leading-[var(--gds-heading-compact-02-line-height)] text-[var(--gds-text-primary)]">{heading}</p>
        <div className="flex">
          <IconButton label="Semana anterior" type="button" disabled={disabled || Boolean(min && days[0]! <= min)} onClick={() => setShown(addDays(days[0]!, -7))}>
            <ChevronLeft aria-hidden="true" />
          </IconButton>
          <IconButton label="Semana seguinte" type="button" disabled={disabled || Boolean(max && days[6]! >= max)} onClick={() => setShown(addDays(days[0]!, 7))}>
            <ChevronRight aria-hidden="true" />
          </IconButton>
        </div>
      </div>
      <div role="radiogroup" aria-labelledby={`${groupId}-label`} aria-required={required || undefined} aria-disabled={disabled || undefined} className="mt-2 grid grid-cols-7">
        {days.map((day, index) => {
          const selected = day === chosen
          const off = unavailable(day)
          const isToday = day === today
          return (
            <button
              key={day}
              ref={(element) => { refs.current[index] = element }}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-disabled={off || undefined}
              aria-label={`${spoken(day)}${isToday ? ", hoje" : ""}${off && !disabled ? ", indisponível" : ""}`}
              tabIndex={day === tabbable ? 0 : -1}
              onClick={() => choose(day)}
              onKeyDown={(event) => onKeyDown(event, day)}
              className={cn(
                "flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 py-2 outline-2 -outline-offset-2 outline-transparent focus-visible:outline-[var(--gds-focus)]",
                // On the blue of the chosen day, a white line inside the outline keeps the focus visible.
                selected ? "bg-[var(--gds-interactive)] text-[var(--gds-text-on-color)] focus-visible:shadow-[inset_0_0_0_3px_var(--gds-focus-inset)]" : "hover:bg-[var(--gds-layer-hover-01)]",
                off && "cursor-not-allowed hover:bg-transparent",
                isToday && !selected && "shadow-[inset_0_-3px_0_var(--gds-interactive)]",
              )}
            >
              <span aria-hidden="true" className={cn("text-[length:var(--gds-label-01-font-size)] uppercase", selected ? "" : off ? "text-[var(--gds-text-disabled)]" : "text-[var(--gds-text-secondary)]")}>
                {SHORT_WEEKDAYS[dayToDate(day).getDay()]}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "text-[length:var(--gds-heading-compact-02-font-size)] tabular-nums",
                  (selected || isToday) && "font-semibold",
                  !selected && (off ? "text-[var(--gds-text-disabled)] line-through" : isToday ? "text-[var(--gds-link-primary)]" : monthOf(day) !== month ? "text-[var(--gds-text-secondary)]" : "text-[var(--gds-text-primary)]"),
                )}
              >
                {Number(day.slice(8))}
              </span>
            </button>
          )
        })}
      </div>
      {(name || required) && (
        // Sends the day with the form, and lets the browser refuse an empty one when `required`.
        <input
          tabIndex={-1}
          aria-hidden="true"
          name={name}
          value={chosen}
          required={required}
          disabled={disabled}
          onChange={() => {}}
          onFocus={() => refs.current[days.indexOf(tabbable ?? "")]?.focus()}
          className="sr-only"
        />
      )}
    </fieldset>
  )
}

export { WeekDayPicker }
export type { WeekDayPickerProps }
