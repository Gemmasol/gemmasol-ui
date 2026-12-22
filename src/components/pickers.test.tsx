// @vitest-environment jsdom
import { act, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { axeViolations, renderWithAxe } from "../testing/a11y.js"
import { ComboBox, DatePicker, DateTimeField, TimeInput } from "./pickers.js"

/** Combo box, date picker and time input — keyboard, limits, submitted value. */

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
})

const submitted = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries())
const form = (children: React.ReactNode) => <form aria-label="Teste">{children}</form>

describe("Carbon combo box", () => {
  const options = [
    { value: "j06", label: "Infeção aguda das vias aéreas superiores", description: "J06.9" },
    { value: "i10", label: "Hipertensão essencial", description: "I10" },
    { value: "e11", label: "Diabetes mellitus tipo 2", description: "E11.9" },
  ]

  it("filters as typed (accents ignored), is chosen with the keyboard and submits the value", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(form(<><label htmlFor="dx">Diagnóstico</label><ComboBox id="dx" name="diagnosis" options={options} /></>))
    expect(problems).toEqual([])
    const input = view.getByRole("combobox", { name: "Diagnóstico" })
    await user.type(input, "infecao")
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Infeção aguda das vias aéreas superioresJ06.9"])
    await user.clear(input)
    await user.type(input, "tensao")
    await user.keyboard("{ArrowDown}{Enter}")
    expect((input as HTMLInputElement).value).toBe("Hipertensão essencial")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ diagnosis: "i10" })
    await user.type(input, "x")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ diagnosis: "" })
  })

  it("opens on the chosen option, so Enter keeps it", async () => {
    const user = userEvent.setup()
    const { view } = await renderWithAxe(form(<><label htmlFor="dx2">Diagnóstico</label><ComboBox id="dx2" name="diagnosis" options={options} defaultValue={options[2]} /></>))
    await user.click(view.getByRole("combobox"))
    expect(screen.getAllByRole("option")).toHaveLength(3)
    await user.keyboard("{Enter}")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ diagnosis: "e11" })
  })

  it("keeps no text that chose nothing: the whole name is taken on leaving, the rest is cleared", async () => {
    const user = userEvent.setup()
    const { view } = await renderWithAxe(form(<><label htmlFor="dx3">Diagnóstico</label><ComboBox id="dx3" name="diagnosis" options={options} /></>))
    const input = view.getByRole("combobox") as HTMLInputElement
    await user.type(input, "hipertensao essencial")
    await user.tab()
    expect(input.value).toBe("Hipertensão essencial")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ diagnosis: "i10" })
    await user.clear(input)
    await user.type(input, "diab")
    await user.tab()
    expect(input.value).toBe("")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ diagnosis: "" })
  })

  it("finds an option by its keywords", async () => {
    const user = userEvent.setup()
    const { view } = await renderWithAxe(<><label htmlFor="nac">Nacionalidade</label><ComboBox id="nac" options={[{ value: "CV", label: "Cabo-verdiana", keywords: "cabo-verdiano" }, { value: "PT", label: "Portuguesa" }]} /></>)
    await user.type(view.getByRole("combobox"), "verdiano")
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Cabo-verdiana"])
  })

  it("searches asynchronously after typing stops, and says when nothing is found", async () => {
    const user = userEvent.setup()
    const search = vi.fn(async (query: string) => options.filter((option) => option.description!.toLowerCase().startsWith(query.toLowerCase())))
    const { view } = await renderWithAxe(<><label htmlFor="cid">CID-10</label><ComboBox id="cid" search={search} /></>)
    await user.type(view.getByRole("combobox"), "e1")
    expect(await screen.findByRole("option", { name: /Diabetes/ })).toBeTruthy()
    expect(search).toHaveBeenLastCalledWith("e1")
    await user.type(view.getByRole("combobox"), "zz")
    expect(await screen.findByText("Sem resultados")).toBeTruthy()
  })
})

describe("Carbon combo box with groups, details, tags and disabled options", () => {
  const favourites = [{ value: "fav-1", label: "Metformina 500 mg", detail: "1 comprimido 2×/dia · 2 embalagens", group: "Favoritos" }]
  const catalogue = [
    { value: "101", label: "Amoxicilina Generis 500 mg", detail: "Amoxicilina · Cápsula · Blister de 16", tags: [{ label: "Genérico", type: "green" as const }], group: "Catálogo SIMFAR" },
    { value: "103", label: "Sevredol 10 mg", detail: "Morfina · Comprimido", tags: [{ label: "Controlo especial", type: "red" as const }], disabled: true, group: "Catálogo SIMFAR" },
  ]

  it("offers the suggestions before typing, shows group headings, details and tags, and never picks a disabled option", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { view, problems } = await renderWithAxe(<><label htmlFor="med">Medicamento</label><ComboBox id="med" options={favourites} search={async () => catalogue} onValueChange={onValueChange} /></>)
    expect(problems).toEqual([])
    const input = view.getByRole("combobox", { name: "Medicamento" })
    await user.click(input)
    expect(screen.getByText("Favoritos")).toBeTruthy()
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Metformina 500 mg1 comprimido 2×/dia · 2 embalagens"])

    await user.type(input, "a")
    expect(await screen.findByText("Catálogo SIMFAR")).toBeTruthy()
    // The open list, headings included, passes axe.
    expect((await axeViolations(document.body)).map((violation) => violation.id)).toEqual([])
    const controlled = screen.getByRole("option", { name: /Sevredol/ })
    expect(controlled.getAttribute("aria-disabled")).toBe("true")
    expect(controlled.textContent).toContain("Controlo especial")
    await user.pointer({ keys: "[MouseLeft>]", target: controlled })
    expect(onValueChange).not.toHaveBeenCalled()
    await user.keyboard("{ArrowDown}{Enter}")
    expect(onValueChange).not.toHaveBeenCalled()
    await user.keyboard("{ArrowUp}{Enter}")
    expect(onValueChange).toHaveBeenLastCalledWith(catalogue[0])
    expect((input as HTMLInputElement).value).toBe("Amoxicilina Generis 500 mg")
  })
})

describe("Carbon date picker", () => {
  it("takes dd/mm/aaaa, submits YYYY-MM-DD and refuses days outside its limits", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(form(<><label htmlFor="dia">Dia</label><DatePicker id="dia" name="date" min="2026-11-21" max="2026-12-31" /></>))
    expect(problems).toEqual([])
    const input = view.getByLabelText("Dia")
    await user.type(input, "5/12/2026{Enter}")
    expect((input as HTMLInputElement).value).toBe("05/12/2026")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ date: "2026-12-05" })
    await user.clear(input)
    await user.type(input, "20/11/2026{Enter}")
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ date: "" })
  })

  it("opens a Portuguese calendar whose week starts on Monday, and picks a day", async () => {
    const user = userEvent.setup()
    const { view } = await renderWithAxe(form(<><label htmlFor="d">Dia</label><DatePicker id="d" name="date" defaultValue="2026-11-21" min="2026-11-21" /></>))
    await user.click(view.getByRole("button", { name: "Abrir calendário" }))
    const grid = await screen.findByRole("grid")
    const weekdays = Array.from(grid.querySelectorAll("th")).map((th) => th.textContent?.toLowerCase())
    expect(weekdays[0]).toMatch(/^seg/)
    expect(weekdays[6]).toMatch(/^dom/)
    expect(screen.getByRole("button", { name: /20 de novembro/ }).hasAttribute("disabled")).toBe(true)
    await user.click(screen.getByRole("button", { name: /25 de novembro/ }))
    await waitFor(() => expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ date: "2026-11-25" }))
    expect((view.getByLabelText("Dia") as HTMLInputElement).value).toBe("25/11/2026")
  })
})

describe("Carbon time input", () => {
  it("takes typed times in 24 h, refuses off-step or out-of-hours times, and submits HH:MM", async () => {
    const user = userEvent.setup()
    const problems: (string | null)[] = []
    const { view, problems: axe } = await renderWithAxe(form(<><label htmlFor="hora">Hora</label><TimeInput id="hora" name="time" min="08:00" max="20:00" onProblem={(problem) => problems.push(problem)} /></>))
    expect(axe).toEqual([])
    const input = view.getByRole("combobox", { name: "Hora" })
    await user.type(input, "930{Enter}")
    expect((input as HTMLInputElement).value).toBe("09:30")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ time: "09:30" })
    await user.clear(input)
    await user.type(input, "9:33{Enter}")
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ time: "" })
    expect(problems.at(-1)).toBe("Use intervalos de 5 minutos.")
  })

  it("lists 5-minute slots within its limits and is chosen with the keyboard", async () => {
    const user = userEvent.setup()
    const { view } = await renderWithAxe(form(<><label htmlFor="h">Hora</label><TimeInput id="h" name="time" min="09:00" max="10:00" defaultValue="09:30" /></>))
    const input = view.getByRole("combobox", { name: "Hora" })
    input.focus()
    await user.keyboard("{ArrowDown}")
    const slots = (await screen.findAllByRole("option")).map((option) => option.textContent)
    expect(slots[0]).toBe("09:00")
    expect(slots.at(-1)).toBe("10:00")
    expect(slots).toHaveLength(13)
    await act(async () => user.keyboard("{ArrowDown}{Enter}"))
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ time: "09:35" })
  })
})

describe("Carbon date and time together", () => {
  it("submits one YYYY-MM-DDTHH:MM value, as datetime-local did", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(form(<DateTimeField id="inicio" name="start" label="De" defaultValue="2026-11-23T09:00" required />))
    expect(problems).toEqual([])
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ start: "2026-11-23T09:00" })
    const time = view.getByRole("combobox", { name: "Hora" })
    await user.clear(time)
    await user.type(time, "1430{Enter}")
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ start: "2026-11-23T14:30" })
    await user.clear(time)
    await user.type(time, "1433{Enter}")
    expect(view.getByText("Use intervalos de 5 minutos.")).toBeTruthy()
    expect(submitted(view.getByRole("form") as HTMLFormElement)).toEqual({ start: "" })
  })
})
