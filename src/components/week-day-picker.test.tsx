// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { WeekDayPicker } from "./week-day-picker.js"

const submitted = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries())
const day = (name: RegExp) => screen.getByRole("radio", { name })
const shownDays = () => screen.getAllByRole("radio").map((radio) => radio.getAttribute("aria-label")!.split(",")[1]!.trim())

describe("WeekDayPicker", () => {
  it("shows the week of today from Monday, names each day in full, and submits the chosen one", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(<form aria-label="Marcação"><WeekDayPicker label="Dia da consulta" name="dia" today="2026-12-23" /></form>)
    expect(problems).toEqual([])
    expect(screen.getByRole("radiogroup", { name: "Dia da consulta" })).toBeTruthy()
    expect(screen.getByText("Dezembro de 2026")).toBeTruthy()
    expect(shownDays()).toEqual(["21 de dezembro de 2026", "22 de dezembro de 2026", "23 de dezembro de 2026", "24 de dezembro de 2026", "25 de dezembro de 2026", "26 de dezembro de 2026", "27 de dezembro de 2026"])
    expect(day(/^quarta-feira, 23 de dezembro de 2026, hoje$/).tabIndex).toBe(0)

    const form = view.getByRole("form") as HTMLFormElement
    expect(submitted(form)).toEqual({ dia: "" })
    await user.click(day(/24 de dezembro/))
    expect(day(/24 de dezembro/).getAttribute("aria-checked")).toBe("true")
    expect(submitted(form)).toEqual({ dia: "2026-12-24" })
  })

  it("moves a day with the arrow keys and a week with Page Down, into the next week and year", async () => {
    const user = userEvent.setup()
    await renderWithAxe(<WeekDayPicker label="Dia" defaultValue="2026-12-27" today="2026-12-23" />)
    day(/27 de dezembro/).focus()
    await user.keyboard("{ArrowRight}")
    expect(document.activeElement?.getAttribute("aria-label")).toBe("segunda-feira, 28 de dezembro de 2026")
    expect(document.activeElement?.getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("Dezembro de 2026")).toBeTruthy()
    await user.keyboard("{PageDown}")
    expect(document.activeElement?.getAttribute("aria-label")).toBe("segunda-feira, 4 de janeiro de 2027")
    expect(screen.getByText("Janeiro de 2027")).toBeTruthy()
    await user.keyboard("{End}")
    expect(document.activeElement?.getAttribute("aria-label")).toBe("domingo, 10 de janeiro de 2027")
  })

  it("skips days that cannot be chosen, and stops the arrows at the limits", async () => {
    const user = userEvent.setup()
    const onValueChange = (picked: string) => picks.push(picked)
    const picks: string[] = []
    await renderWithAxe(<WeekDayPicker label="Dia" today="2026-12-23" min="2026-12-23" max="2026-12-31" isDayDisabled={(each) => each === "2026-12-25" || each === "2026-12-26" || each === "2026-12-27"} onValueChange={onValueChange} />)
    expect(screen.getByRole("button", { name: "Semana anterior" }).hasAttribute("disabled")).toBe(true)
    expect(day(/22 de dezembro/).getAttribute("aria-label")).toMatch(/indisponível$/)
    await user.click(day(/22 de dezembro/))
    await user.click(day(/25 de dezembro/))
    expect(picks).toEqual([])

    day(/24 de dezembro/).focus()
    fireEvent.keyDown(document.activeElement!, { key: "ArrowRight" })
    expect(picks).toEqual(["2026-12-28"])
    await user.click(screen.getByRole("button", { name: "Semana seguinte" }))
    expect(screen.getByRole("button", { name: "Semana seguinte" }).hasAttribute("disabled")).toBe(true)
  })

  it("starts on Sunday when asked, and names a week across two months after most of its days", async () => {
    await renderWithAxe(<WeekDayPicker label="Dia" weekStartsOn={0} today="2026-12-01" />)
    expect(shownDays()[0]).toBe("29 de novembro de 2026")
    expect(screen.getByText("Dezembro de 2026")).toBeTruthy()
  })

  it("is required in a form, and sends nothing when disabled", async () => {
    const { view } = await renderWithAxe(
      <form aria-label="Marcação">
        <WeekDayPicker label="Dia" name="dia" today="2026-12-23" required />
        <WeekDayPicker id="outro" label="Outro dia" name="outro" today="2026-12-23" defaultValue="2026-12-24" disabled />
      </form>,
    )
    const form = view.getByRole("form") as HTMLFormElement
    expect(form.checkValidity()).toBe(false)
    expect(submitted(form)).toEqual({ dia: "" })
    expect(screen.getByRole("radiogroup", { name: "Dia" }).getAttribute("aria-required")).toBe("true")
  })
})
