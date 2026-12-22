// @vitest-environment jsdom
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { axeViolations, renderWithAxe } from "../testing/a11y.js"
import { DateRangePicker } from "./date-range-picker.js"

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
})

const form = (children: React.ReactNode) => <form aria-label="Teste">{children}</form>
const submitted = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries())

describe("DateRangePicker", () => {
  it("shows one interval field, opens the selectors, and supports a custom joiner", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(form(<DateRangePicker id="periodo" label="Período" defaultStart="2026-11-20" defaultEnd="2026-11-23" />))
    expect(problems).toEqual([])
    expect(view.getByRole("button", { name: "Período: 20/11/2026 até 23/11/2026" })).toBeTruthy()
    expect(view.queryByRole("textbox", { name: "Data de início" })).toBeNull()
    await user.click(view.getByRole("button", { name: /Período:/ }))
    expect(await screen.findByRole("dialog", { name: "Selecionar Período" })).toBeTruthy()
    expect(screen.getByRole("textbox", { name: "Data de início" })).toBeTruthy()
    expect(screen.getByRole("textbox", { name: "Data de fim" })).toBeTruthy()
    expect(await axeViolations(document.body)).toEqual([])
    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Selecionar Período" })).toBeNull())

    const custom = (await renderWithAxe(form(<DateRangePicker id="personalizado" label="Marcação" defaultStart="2026-11-20" defaultEnd="2026-11-23" joiner="a" />))).view
    expect(custom.getByRole("button", { name: "Marcação: 20/11/2026 a 23/11/2026" })).toBeTruthy()
  })

  it("submits inclusive dates, clears an end overtaken by the start, and rejects an earlier end", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(form(<DateRangePicker id="periodo" label="Período" startName="start" endName="end" defaultStart="2026-11-20" defaultEnd="2026-11-23" />))
    expect(problems).toEqual([])
    await user.click(view.getByRole("button", { name: /Período:/ }))
    const formElement = view.getByRole("form") as HTMLFormElement
    expect(submitted(formElement)).toEqual({ start: "2026-11-20", end: "2026-11-23" })

    const start = view.getByRole("textbox", { name: "Data de início" })
    await user.clear(start)
    await user.type(start, "25/11/2026{Enter}")
    expect(submitted(formElement)).toEqual({ start: "2026-11-25", end: "" })

    const end = view.getByRole("textbox", { name: "Data de fim" })
    await user.type(end, "25/11/2026{Enter}")
    expect(submitted(formElement)).toEqual({ start: "2026-11-25", end: "2026-11-25" })
    expect(view.getByRole("button", { name: "Período: 25/11/2026 até 25/11/2026" })).toBeTruthy()
    await user.clear(end)
    await user.type(end, "24/11/2026{Enter}")
    expect(end.getAttribute("aria-invalid")).toBe("true")
    expect(submitted(formElement)).toEqual({ start: "2026-11-25", end: "" })
  })

  it("disables days before the start in the end calendar", async () => {
    const user = userEvent.setup()
    const { view } = await renderWithAxe(form(<DateRangePicker id="periodo" label="Período" defaultStart="2026-11-20" />))
    await user.click(view.getByRole("button", { name: /Período:/ }))
    await user.click(screen.getAllByRole("button", { name: "Abrir calendário" })[1]!)
    expect((await screen.findByRole("button", { name: /19 de novembro/ })).hasAttribute("disabled")).toBe(true)
    await user.click(screen.getByRole("button", { name: /25 de novembro/ }))
    await waitFor(() => expect((view.getByRole("textbox", { name: "Data de fim" }) as HTMLInputElement).value).toBe("25/11/2026"))
  })

  it("submits local datetimes and requires the end to be later on the same day", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(form(<DateRangePicker id="periodo" label="Período" startName="start" endName="end" withTime defaultStart="2026-11-23T09:00" defaultEnd="2026-11-23T10:00" required />))
    expect(problems).toEqual([])
    const formElement = view.getByRole("form") as HTMLFormElement
    expect(submitted(formElement)).toEqual({ start: "2026-11-23T09:00", end: "2026-11-23T10:00" })
    expect(view.getByRole("button", { name: /Período \(obrigatório\):/ })).toBeTruthy()
    await user.click(view.getByRole("button", { name: /Período \(obrigatório\):/ }))
    expect(document.querySelectorAll("input[required]")).toHaveLength(4)

    const endTime = view.getByRole("combobox", { name: "Hora de fim" })
    await user.clear(endTime)
    await user.type(endTime, "0900{Enter}")
    expect(view.getByText("O fim tem de ser depois do início.")).toBeTruthy()
    expect(submitted(formElement)).toEqual({ start: "2026-11-23T09:00", end: "" })
    await user.clear(endTime)
    await user.type(endTime, "0905{Enter}")
    expect(submitted(formElement)).toEqual({ start: "2026-11-23T09:00", end: "2026-11-23T09:05" })

    const startTime = view.getByRole("combobox", { name: "Hora de início" })
    await user.clear(startTime)
    await user.type(startTime, "1000{Enter}")
    expect(submitted(formElement)).toEqual({ start: "2026-11-23T10:00", end: "" })
  })

  it("does not submit invalid times and omits disabled names", async () => {
    const user = userEvent.setup()
    const { view } = await renderWithAxe(form(<DateRangePicker id="periodo" label="Período" startName="start" endName="end" withTime defaultStart="2026-11-23T09:00" defaultEnd="2026-11-23T10:00" />))
    await user.click(view.getByRole("button", { name: /Período:/ }))
    const endTime = view.getByRole("combobox", { name: "Hora de fim" })
    await user.clear(endTime)
    await user.type(endTime, "1007{Enter}")
    expect(view.getByText("Use intervalos de 5 minutos.")).toBeTruthy()
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ start: "2026-11-23T09:00", end: "" })
    await user.clear(endTime)
    await user.type(endTime, "25:00{Enter}")
    expect(view.getByText("Indique a hora como 09:30.")).toBeTruthy()
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ start: "2026-11-23T09:00", end: "" })

    const disabled = (await renderWithAxe(form(<DateRangePicker id="disabled" label="Indisponível" startName="from" endName="to" defaultStart="2026-11-23" defaultEnd="2026-11-24" disabled />))).view
    expect(submitted(disabled.getByRole("form") as HTMLFormElement)).toEqual({})
    expect(disabled.getByRole("button", { name: /Indisponível:/ }).hasAttribute("disabled")).toBe(true)
  })

  it("does not submit invalid initial dates or off-step initial times", async () => {
    const dates = (await renderWithAxe(form(<DateRangePicker id="dates" label="Datas" startName="from" endName="to" defaultStart="2026-02-31" defaultEnd="2026-03-02" />))).view
    expect(submitted(dates.getByRole("form") as HTMLFormElement)).toEqual({ from: "", to: "" })
    const times = (await renderWithAxe(form(<DateRangePicker id="times" label="Horas" startName="from" endName="to" withTime defaultStart="2026-03-01T09:07" defaultEnd="2026-03-01T10:00" />))).view
    expect(submitted(times.getByRole("form") as HTMLFormElement)).toEqual({ from: "", to: "" })
  })

  it("shows a server error linked to the interval field", async () => {
    const { view, problems } = await renderWithAxe(form(<DateRangePicker id="periodo" label="Período" error="Escolha um intervalo válido." />))
    expect(problems).toEqual([])
    expect(view.getByText("Escolha um intervalo válido.").id).toBe("periodo-error")
    expect(view.getByRole("button", { name: /Período:/ }).getAttribute("aria-describedby")).toBe("periodo-error")
  })
})
