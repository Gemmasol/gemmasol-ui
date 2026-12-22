// @vitest-environment jsdom
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { axeViolations, renderWithAxe } from "../testing/a11y.js"
import { Field } from "./field.js"
import { MultiSelect } from "./multi-select.js"

/** The Carbon multi-select — keyboard, the limit, submitted values, axe in each state. */

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
})

const options = [
  { value: "maria", label: "Dra. Maria Lopes" },
  { value: "joao", label: "Dr. João Silva" },
  { value: "paulo", label: "Dr. Paulo Tavares" },
  { value: "rita", label: "Dra. Rita Fortes", detail: "Ausente esta semana", disabled: true },
  { value: "ilda", label: "Dra. Ilda Semedo" },
]
const sent = (form: HTMLFormElement) => new FormData(form).getAll("profissionais")

describe("Carbon multi-select", () => {
  it("opens with the keyboard, ticks without closing and submits one value per choice in the options' order", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(<form aria-label="Teste"><Field id="pros" label="Profissionais"><MultiSelect id="pros" name="profissionais" options={options} /></Field></form>)
    expect(problems).toEqual([])
    const field = view.getByRole("combobox", { name: "Profissionais" })
    expect(field.textContent).toBe("Escolha uma ou mais opções")
    field.focus()
    await user.keyboard("{ArrowDown}")
    expect(screen.getByRole("listbox", { name: "Profissionais" }).getAttribute("aria-multiselectable")).toBe("true")
    await user.keyboard("{ArrowDown}{Enter}{ArrowUp} ")
    expect(screen.getByRole("listbox")).toBeTruthy()
    expect(screen.getAllByRole("option", { selected: true }).map((option) => option.textContent)).toEqual(["Dra. Maria Lopes", "Dr. João Silva"])
    expect(sent(view.getByRole("form") as HTMLFormElement)).toEqual(["maria", "joao"])
    expect(field.textContent).toBe("Dra. Maria Lopes, Dr. João Silva")
    expect(view.container.querySelector("[data-slot=carbon-multi-select]")!.textContent).toBe("2Dra. Maria Lopes, Dr. João Silva")
    expect(await axeViolations(document.body)).toEqual([])
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("listbox")).toBeNull()
  })

  it("stops at max: the other options are disabled and the list says so", async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    const { view } = await renderWithAxe(<><label htmlFor="cap">Profissionais</label><MultiSelect id="cap" options={options} max={2} defaultValue={["joao"]} onValueChange={change} /></>)
    await user.click(view.getByRole("combobox"))
    expect(screen.getByText("Escolha até 2.")).toBeTruthy()
    await user.click(screen.getByRole("option", { name: "Dra. Ilda Semedo" }))
    expect(change).toHaveBeenLastCalledWith(["joao", "ilda"])
    expect(screen.getByText("Escolheu 2 de 2. Desmarque um para escolher outro.")).toBeTruthy()
    expect(screen.getByRole("option", { name: "Dra. Maria Lopes" }).getAttribute("aria-disabled")).toBe("true")
    await user.click(screen.getByRole("option", { name: "Dra. Maria Lopes" }))
    expect(change).toHaveBeenCalledTimes(1)
    await user.click(screen.getByRole("option", { name: "Dr. João Silva" }))
    expect(change).toHaveBeenLastCalledWith(["ilda"])
    expect(screen.getByRole("option", { name: "Dra. Maria Lopes" }).getAttribute("aria-disabled")).toBeNull()
  })

  it("clears every choice with the selection tag's ×, back on the field", async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    const { view, problems } = await renderWithAxe(<form aria-label="Teste"><label htmlFor="clr">Profissionais</label><MultiSelect id="clr" name="profissionais" options={options} defaultValue={["maria", "ilda"]} onValueChange={change} /></form>)
    expect(problems).toEqual([])
    await user.click(view.getByRole("button", { name: "Limpar todas as escolhas" }))
    expect(change).toHaveBeenLastCalledWith([])
    expect(sent(view.getByRole("form") as HTMLFormElement)).toEqual([])
    expect(view.queryByRole("button", { name: "Limpar todas as escolhas" })).toBeNull()
    expect(document.activeElement).toBe(view.getByRole("combobox", { name: "Profissionais" }))
  })

  it("never ticks a disabled option, follows a controlled value and stays shut when disabled", async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    const { view } = await renderWithAxe(<><label htmlFor="ctl">Profissionais</label><MultiSelect id="ctl" options={options} value={["paulo"]} onValueChange={change} /></>)
    await user.click(view.getByRole("combobox"))
    await user.click(screen.getByRole("option", { name: /Dra. Rita Fortes/ }))
    expect(change).not.toHaveBeenCalled()
    await user.click(screen.getByRole("option", { name: "Dra. Maria Lopes" }))
    expect(change).toHaveBeenLastCalledWith(["maria", "paulo"])
    expect(screen.getAllByRole("option", { selected: true }).map((option) => option.textContent)).toEqual(["Dr. Paulo Tavares"])

    const shut = await renderWithAxe(<><label htmlFor="off">Profissionais</label><MultiSelect id="off" options={options} defaultValue={["maria"]} disabled /></>)
    expect(shut.problems).toEqual([])
    expect((shut.view.getByRole("button", { name: "Limpar todas as escolhas" }) as HTMLButtonElement).disabled).toBe(true)
    await user.click(shut.view.getByRole("combobox"))
    expect(screen.queryByRole("listbox")).toBeNull()
  })
})
