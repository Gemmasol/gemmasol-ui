"use client"

import * as React from "react"
import { cn } from "cn"
import { CalendarDays } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { dateToDay, dayToDate, dayWithin, formatDay, parseTime, timeProblem } from "./date-time.js"
import { Field } from "./field.js"
import { controlClassName } from "./field-styles.js"
import { DatePicker, TimeInput } from "./pickers.js"
import { RAISED } from "../lib/elevation.js"

type DateRangePickerProps = {
  id: string
  label: string
  startName?: string
  endName?: string
  /** Local `YYYY-MM-DD` or `YYYY-MM-DDTHH:MM`, matching `withTime`. */
  defaultStart?: string
  defaultEnd?: string
  /** Include a 24-hour time at each endpoint. */
  withTime?: boolean
  /** Inclusive calendar limits, `YYYY-MM-DD`. */
  min?: string
  max?: string
  /** Minutes between time choices; 5 by default. */
  timeStep?: number
  /** Word between the displayed endpoints; `até` by default. */
  joiner?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
  className?: string
}

/** One interval field with linked selectors in a dropdown and separate form values. */
function DateRangePicker({ id, label, startName, endName, defaultStart = "", defaultEnd = "", withTime = false, min, max, timeStep = 5, joiner = "até", placeholder = "Selecionar período", required, disabled, error, className }: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [startDay, setStartDay] = React.useState(defaultStart.slice(0, 10))
  const [endDay, setEndDay] = React.useState(defaultEnd.slice(0, 10))
  const [startTime, setStartTime] = React.useState(withTime ? defaultStart.slice(11, 16) : "")
  const [endTime, setEndTime] = React.useState(withTime ? defaultEnd.slice(11, 16) : "")
  const [startProblem, setStartProblem] = React.useState<string | null>(null)
  const [endProblem, setEndProblem] = React.useState<string | null>(null)

  const validDay = (day: string) => /^\d{4}-\d{2}-\d{2}$/.test(day) && dateToDay(dayToDate(day)) === day && dayWithin(day, min, max)
  const validTime = (time: string) => Boolean(time && parseTime(time) === time && !timeProblem(time, { step: timeStep }))
  const startValue = validDay(startDay) && (!withTime || validTime(startTime)) ? `${startDay}${withTime ? `T${startTime}` : ""}` : ""
  const endCandidate = validDay(endDay) && (!withTime || validTime(endTime)) ? `${endDay}${withTime ? `T${endTime}` : ""}` : ""
  const badOrder = Boolean(startValue && endCandidate && (withTime ? endCandidate <= startValue : endCandidate < startValue))
  const endValue = startValue && !badOrder ? endCandidate : ""
  const shown = badOrder ? "O fim tem de ser depois do início." : error
  const endMin = startDay && (!min || startDay > min) ? startDay : min
  const rangeText = startValue && endValue
    ? `${formatDay(startDay)}${withTime ? ` ${startTime}` : ""} ${joiner} ${formatDay(endDay)}${withTime ? ` ${endTime}` : ""}`
    : ""

  const clearEndTime = () => { setEndTime(""); setEndProblem(null) }
  const changeStartDay = (day: string) => {
    setStartDay(day)
    if (!day || (endDay && endDay < day)) {
      setEndDay("")
      clearEndTime()
    } else if (withTime && day === endDay && startTime && endTime && endTime <= startTime) clearEndTime()
  }
  const changeStartTime = (time: string) => {
    setStartTime(time)
    if (withTime && time && startDay === endDay && endTime && endTime <= time) clearEndTime()
  }
  const changeEndDay = (day: string) => {
    setEndDay(day)
    if (!day || (withTime && day === startDay && startTime && endTime && endTime <= startTime)) clearEndTime()
  }

  return (
    <PopoverPrimitive.Root open={open && !disabled} onOpenChange={setOpen}>
      <div data-slot="carbon-date-range" className={cn("min-w-0", className)}>
        <Field id={id} label={label} required={required} error={shown}>
          <PopoverPrimitive.Trigger asChild>
            <button
              id={id}
              type="button"
              disabled={disabled}
              aria-label={`${label}${required ? " (obrigatório)" : ""}: ${rangeText || placeholder}`}
              aria-invalid={shown ? true : undefined}
              aria-describedby={shown ? `${id}-error` : undefined}
              aria-controls={`${id}-options`}
              title={rangeText || undefined}
              className={cn(controlClassName, "flex h-auto min-h-10 items-center justify-between gap-3 py-2 text-left", !rangeText && "text-[var(--gds-text-helper)]")}
            >
              <span className="min-w-0">{rangeText || placeholder}</span>
              <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-[var(--gds-icon-primary)]" />
            </button>
          </PopoverPrimitive.Trigger>
        </Field>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            id={`${id}-options`}
            align="start"
            sideOffset={4}
            collisionPadding={16}
            aria-label={`Selecionar ${label}`}
            className={cn("z-50 max-h-[var(--radix-popover-content-available-height)] w-[calc(100vw-2rem)] max-w-3xl overflow-y-auto bg-[var(--gds-layer-01)] p-4 outline-none", RAISED)}
          >
            <div className={cn("grid gap-4", withTime ? "lg:grid-cols-2" : "sm:grid-cols-2")}>
              <div className={cn("grid min-w-0 gap-2", withTime && "sm:grid-cols-[minmax(0,1fr)_8rem]")}>
                <Field id={`${id}-start-day`} label="Data de início" required={required}>
                  <DatePicker id={`${id}-start-day`} value={startDay} onValueChange={changeStartDay} min={min} max={max} required={required} disabled={disabled} />
                </Field>
                {withTime && <Field id={`${id}-start-time`} label="Hora de início" required={required} error={startProblem ?? undefined}>
                  <TimeInput id={`${id}-start-time`} value={startTime} onValueChange={changeStartTime} onProblem={setStartProblem} step={timeStep} required={required} disabled={disabled} aria-invalid={startProblem ? true : undefined} aria-describedby={startProblem ? `${id}-start-time-error` : undefined} />
                </Field>}
              </div>
              <div className={cn("grid min-w-0 gap-2", withTime && "sm:grid-cols-[minmax(0,1fr)_8rem]")}>
                <Field id={`${id}-end-day`} label="Data de fim" required={required}>
                  <DatePicker id={`${id}-end-day`} value={endDay} onValueChange={changeEndDay} min={endMin} max={max} required={required} disabled={disabled} aria-invalid={shown ? true : undefined} aria-describedby={shown ? `${id}-error` : undefined} />
                </Field>
                {withTime && <Field id={`${id}-end-time`} label="Hora de fim" required={required} error={endProblem ?? undefined}>
                  <TimeInput id={`${id}-end-time`} value={endTime} onValueChange={setEndTime} onProblem={setEndProblem} min={startDay === endDay ? startTime || undefined : undefined} step={timeStep} required={required} disabled={disabled} aria-invalid={endProblem || badOrder ? true : undefined} aria-describedby={endProblem ? `${id}-end-time-error` : badOrder ? `${id}-error` : undefined} />
                </Field>}
              </div>
            </div>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
        {startName && <input type="hidden" name={startName} value={startValue} disabled={disabled} />}
        {endName && <input type="hidden" name={endName} value={endValue} disabled={disabled} />}
      </div>
    </PopoverPrimitive.Root>
  )
}

export { DateRangePicker }
export type { DateRangePickerProps }
