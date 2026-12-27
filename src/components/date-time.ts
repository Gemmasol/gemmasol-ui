/**
 * Pure date and time rules of the Carbon pickers. Days are `YYYY-MM-DD` strings and
 * times `HH:MM`, as the forms and services expect: no Date objects cross the boundary, so no time-zone
 * shift can move a day.
 */

const pad = (value: number) => String(value).padStart(2, "0")

/** "21/11/2026" (or 21-11-2026, 21.11.2026, 2/3/2026) → "2026-11-21"; null when not a real date. */
export function parseDay(text: string): string | null {
  const match = text.trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/)
  if (!match) return null
  const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const date = new Date(Date.UTC(year, month - 1, day))
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null
  return `${year}-${pad(month)}-${pad(day)}`
}

/** "2026-11-21" → "21/11/2026". */
export function formatDay(day: string): string {
  const [year, month, date] = day.split("-")
  return `${date}/${month}/${year}`
}

/** Whether a day lies within optional `min` and `max` (both inclusive, `YYYY-MM-DD`). */
export function dayWithin(day: string, min?: string, max?: string): boolean {
  return (!min || day >= min) && (!max || day <= max)
}

/** A local Date for the calendar widget, and back, keeping the calendar day. */
export const dayToDate = (day: string) => {
  const [year, month, date] = day.split("-").map(Number) as [number, number, number]
  return new Date(year, month - 1, date)
}
export const dateToDay = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

/** "930", "9:30", "09h30", "0930" → "09:30"; "9" → "09:00"; null when not a time of day. */
export function parseTime(text: string): string | null {
  const value = text.trim().toLowerCase().replace(/\s+/g, "")
  let hours: number
  let minutes: number
  const separated = value.match(/^(\d{1,2})[:h.](\d{2})?$/)
  const digits = value.match(/^(\d{1,4})$/)
  if (separated) {
    hours = Number(separated[1])
    minutes = Number(separated[2] ?? 0)
  } else if (digits) {
    const raw = digits[1]!
    hours = Number(raw.length <= 2 ? raw : raw.slice(0, raw.length - 2))
    minutes = raw.length <= 2 ? 0 : Number(raw.slice(-2))
  } else return null
  if (hours > 23 || minutes > 59) return null
  return `${pad(hours)}:${pad(minutes)}`
}

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))

/** Every time from `min` to `max` in steps of `step` minutes (defaults: the whole day, 5 minutes). */
export function timeSlots(min = "00:00", max = "23:55", step = 5): string[] {
  const slots: string[] = []
  for (let minute = toMinutes(min); minute <= toMinutes(max); minute += step) slots.push(`${pad(Math.floor(minute / 60))}:${pad(minute % 60)}`)
  return slots
}

/** Why a time is refused (Portuguese), or null: off the step, or outside the limits. */
export function timeProblem(time: string, { min, max, step = 5 }: { min?: string; max?: string; step?: number } = {}): string | null {
  if (toMinutes(time) % step) return `Use intervalos de ${step} minutos.`
  if (min && time < min) return `A partir das ${min}.`
  if (max && time > max) return `Até às ${max}.`
  return null
}

/** The day `count` days after `day` (before, when negative), through the local calendar. */
export function addDays(day: string, count: number): string {
  const date = dayToDate(day)
  date.setDate(date.getDate() + count)
  return dateToDay(date)
}

/** The seven days of the week that holds `day`, from Monday (`weekStartsOn` 1) or Sunday (0). */
export function weekDays(day: string, weekStartsOn: 0 | 1 = 1): string[] {
  const first = addDays(day, -((dayToDate(day).getDay() - weekStartsOn + 7) % 7))
  return Array.from({ length: 7 }, (_, index) => addDays(first, index))
}
