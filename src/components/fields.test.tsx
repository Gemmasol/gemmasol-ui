// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { Checkbox, RadioGroup, RadioTileGroup, Toggle } from "./choice.js"
import { NumberInput, TextAreaField, TextField } from "./field.js"
import { Select } from "./select.js"

/** Fields, their messages, keyboard use and what they submit. */

beforeAll(() => {
  // Radix's select needs these browser APIs, which jsdom lacks.
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
  Element.prototype.setPointerCapture = vi.fn()
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
})

const submitted = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries())

describe("Carbon text fields", () => {
  it("label the field and describe it with the hint, or with the error instead", async () => {
    const hinted = await renderWithAxe(<TextField id="nif" label="NIF" hint="9 dígitos" />)
    expect(hinted.problems).toEqual([])
    const input = hinted.view.getByLabelText("NIF")
    expect(input.getAttribute("aria-describedby")).toBe("nif-hint")
    expect(input.getAttribute("aria-invalid")).toBeNull()

    const invalid = await renderWithAxe(<TextField id="nif" label="NIF" hint="9 dígitos" error="NIF inválido." />)
    expect(invalid.problems).toEqual([])
    const field = invalid.view.getByLabelText("NIF")
    expect(field.getAttribute("aria-invalid")).toBe("true")
    expect(field.getAttribute("aria-describedby")).toBe("nif-error")
    expect(invalid.view.queryByText("9 dígitos")).toBeNull()
    expect(invalid.view.getByText("NIF inválido.")).toBeTruthy()
  })

  it("render the text area accessibly", async () => {
    expect((await renderWithAxe(<TextAreaField id="nota" label="Nota" rows={3} />)).problems).toEqual([])
  })

  it("step the number input within its limits and tell React", async () => {
    const changes: string[] = []
    const { view, problems } = await renderWithAxe(<NumberInput aria-label="Quantidade" min={1} max={3} defaultValue={2} onChange={(event) => changes.push(event.target.value)} />)
    expect(problems).toEqual([])
    const input = view.getByLabelText("Quantidade") as HTMLInputElement
    fireEvent.click(view.getByRole("button", { name: "Aumentar", hidden: true }))
    fireEvent.click(view.getByRole("button", { name: "Aumentar", hidden: true }))
    expect(input.value).toBe("3")
    fireEvent.click(view.getByRole("button", { name: "Diminuir", hidden: true }))
    expect(input.value).toBe("2")
    // At the maximum, + changes nothing, so React reports no change.
    expect(changes).toEqual(["3", "2"])
  })
})

describe("Carbon select on Radix", () => {
  const options = [{ value: "", label: "Sem seguimento" }, { value: "7", label: "7 dias" }, { value: "15", label: "15 dias" }]

  it("is chosen with the keyboard and submits its name and value, the empty value included", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(
      <form aria-label="Plano">
        <label htmlFor="seguimento">Próxima consulta</label>
        <Select id="seguimento" name="followUp" options={options} defaultValue="" />
      </form>,
    )
    expect(problems).toEqual([])
    const form = view.getByRole("form") as HTMLFormElement
    expect(submitted(form)).toEqual({ followUp: "" })
    const trigger = view.getByRole("combobox", { name: "Próxima consulta" })
    expect(trigger.textContent).toBe("Sem seguimento")
    trigger.focus()
    await user.keyboard("{Enter}")
    await user.click(await screen.findByRole("option", { name: "15 dias" }))
    expect(trigger.textContent).toBe("15 dias")
    expect(submitted(form)).toEqual({ followUp: "15" })
  })

  it("shows its placeholder until chosen, and tells a controlled parent", async () => {
    const chosen: string[] = []
    const { view } = await renderWithAxe(<Select aria-label="Profissional" options={[{ value: "a", label: "Ana" }, { value: "r", label: "Rui" }]} onValueChange={(value) => chosen.push(value)} />)
    const trigger = view.getByRole("combobox", { name: "Profissional" })
    expect(trigger.textContent).toBe("Escolha uma opção")
    await userEvent.setup().click(trigger)
    await userEvent.setup().click(await screen.findByRole("option", { name: "Rui" }))
    expect(chosen).toEqual(["r"])
  })

  it("goes back to its placeholder when a controlled parent clears it", async () => {
    const options = [{ value: "a", label: "Ana" }]
    const { view } = await renderWithAxe(<Select aria-label="Profissional" required value="a" options={options} />)
    const trigger = view.getByRole("combobox", { name: "Profissional" })
    expect(trigger.textContent).toBe("Ana")
    expect(trigger.getAttribute("aria-required")).toBe("true")
    view.rerender(<Select aria-label="Profissional" required value="" options={options} />)
    expect(trigger.textContent).toBe("Escolha uma opção")
  })
})

describe("Carbon checkbox, radios and toggle", () => {
  it("submit like native controls and are accessible", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(
      <form aria-label="Preferências">
        <Checkbox id="problema" name="problem" label="Problema ativo" />
        <RadioGroup legend="Certeza" name="certainty" defaultValue="confirmado" options={[{ value: "confirmado", label: "Confirmado" }, { value: "suspeito", label: "Suspeito" }]} />
        <Toggle id="triagem" name="triage" label="Triagem" />
      </form>,
    )
    expect(problems).toEqual([])
    const form = view.getByRole("form") as HTMLFormElement
    expect(submitted(form)).toEqual({ certainty: "confirmado" })
    await user.click(view.getByRole("checkbox", { name: "Problema ativo" }))
    await user.click(view.getByRole("radio", { name: "Suspeito" }))
    await user.click(view.getByRole("switch", { name: "Triagem" }))
    expect(submitted(form)).toEqual({ problem: "on", certainty: "suspeito", triage: "on" })
    expect(view.getByText("Sim")).toBeTruthy()
  })
})

describe("Carbon radio tiles", () => {
  const options = [
    { value: "Essencial", label: "Essencial", description: "Inclui 1 profissional." },
    { value: "Clínica", label: "Clínica", description: "Inclui até 5 profissionais." },
  ]

  it("submit the chosen tile, name it by its label and describe it", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { view, problems } = await renderWithAxe(
      <form aria-label="Pedido">
        <RadioTileGroup id="plan" legend="Plano" name="plan" columns={2} options={options} onValueChange={onValueChange} />
      </form>,
    )
    expect(problems).toEqual([])
    const form = view.getByRole("form") as HTMLFormElement
    expect(view.getByRole("radiogroup", { name: "Plano" }).id).toBe("plan")
    expect(submitted(form)).toEqual({})
    const clinica = view.getByRole("radio", { name: "Clínica" })
    expect(clinica.getAttribute("aria-describedby")).toBe("plan-Clínica-description")
    await user.click(clinica)
    expect(clinica.getAttribute("aria-checked")).toBe("true")
    expect(onValueChange).toHaveBeenCalledWith("Clínica")
    expect(submitted(form)).toEqual({ plan: "Clínica" })
  })

  it("marks every tile when invalid", async () => {
    const { view } = await renderWithAxe(<RadioTileGroup legend="Plano" name="plan" invalid options={options} />)
    expect(view.getAllByRole("radio").every((radio) => radio.hasAttribute("data-invalid"))).toBe(true)
  })
})
