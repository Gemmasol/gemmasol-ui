import { describe, expect, it } from "vitest"

import { dateToDay, dayToDate, dayWithin, formatDay, parseDay, parseTime, timeProblem, timeSlots } from "./date-time.js"

describe("picker dates", () => {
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
