import { describe, expect, it } from "vitest"

import { addDays, dateToDay, dayToDate, dayWithin, formatDay, parseDay, parseTime, timeProblem, timeSlots, weekDays } from "./date-time.js"

describe("picker dates", () => {
  it("finds the week of a day, from Monday or Sunday, across months, years and clock changes", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01")
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28")
    expect(addDays("2026-03-28", 2)).toBe("2026-03-30")
    expect(weekDays("2026-12-27")).toEqual(["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27"])
    expect(weekDays("2026-12-27", 0)[0]).toBe("2026-12-27")
    expect(weekDays("2026-12-30")).toEqual(["2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03"])
    expect(weekDays("2026-12-03", 0)).toEqual(["2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"])
  })

  it("reads dd/mm/aaaa as typed in Cabo Verde and refuses impossible days", () => {
    expect(parseDay("21/11/2026")).toBe("2026-11-21")
    expect(parseDay("2/3/2026")).toBe("2026-03-02")
    expect(parseDay("21-11-2026")).toBe("2026-11-21")
    expect(parseDay("31/02/2026")).toBeNull()
    expect(parseDay("2026-11-21")).toBeNull()
    expect(parseDay("")).toBeNull()
    expect(formatDay("2026-11-21")).toBe("21/11/2026")
  })

  it("keeps limits inclusive and the calendar day through Date", () => {
    expect(dayWithin("2026-11-21", "2026-11-21", "2026-12-31")).toBe(true)
    expect(dayWithin("2026-11-20", "2026-11-21")).toBe(false)
    expect(dayWithin("2027-01-01", undefined, "2026-12-31")).toBe(false)
    expect(dateToDay(dayToDate("2026-03-29"))).toBe("2026-03-29")
  })
})

describe("picker times", () => {
  it("reads typed times in 24 h", () => {
    expect(["930", "9:30", "09h30", "0930", "9", "14:05", "2355"].map(parseTime)).toEqual(["09:30", "09:30", "09:30", "09:30", "09:00", "14:05", "23:55"])
    expect(["24:00", "9:60", "abc", "", "12345"].map(parseTime)).toEqual([null, null, null, null, null])
  })

  it("offers 5-minute slots and refuses times off the step or outside the limits", () => {
    expect(timeSlots("09:00", "09:20")).toEqual(["09:00", "09:05", "09:10", "09:15", "09:20"])
    expect(timeSlots()).toHaveLength(288)
    expect(timeProblem("09:33")).toBe("Use intervalos de 5 minutos.")
    expect(timeProblem("07:00", { min: "08:00" })).toBe("A partir das 08:00.")
    expect(timeProblem("21:00", { max: "20:00" })).toBe("Até às 20:00.")
    expect(timeProblem("09:30", { min: "08:00", max: "20:00" })).toBeNull()
  })
})
