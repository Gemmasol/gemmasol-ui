// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { OtpField } from "./otp-field.js"

/** The one-time code field: its names, typing, pasting and what the form receives. */

const boxes = () => screen.getAllByRole("textbox")
const submitted = (form: HTMLFormElement) => Object.fromEntries(new FormData(form).entries())

describe("OtpField", () => {
  it("is a group named by its label, with one named box per character and the hint", async () => {
    const { view, problems } = await renderWithAxe(<OtpField id="codigo" label="Código" hint="Enviado por SMS." length={4} />)
    expect(problems).toEqual([])
    expect(view.getByRole("group", { name: "Código" })).toBeTruthy()
    expect(boxes().map((box) => box.getAttribute("aria-label"))).toEqual(["Algarismo 1 de 4", "Algarismo 2 de 4", "Algarismo 3 de 4", "Algarismo 4 de 4"])
    expect(boxes()[0]!.getAttribute("aria-describedby")).toBe("codigo-hint")
    expect(boxes()[0]!.getAttribute("inputmode")).toBe("numeric")
    expect(boxes()[0]!.getAttribute("autocomplete")).toBe("one-time-code")
  })

  it("shows the error instead of the hint and marks every box invalid", async () => {
    const { view, problems } = await renderWithAxe(<OtpField id="codigo" label="Código" hint="Enviado por SMS." error="O código tem 6 algarismos." />)
    expect(problems).toEqual([])
    expect(view.queryByText("Enviado por SMS.")).toBeNull()
    for (const box of boxes()) {
      expect(box.getAttribute("aria-invalid")).toBe("true")
      expect(box.getAttribute("aria-describedby")).toBe("codigo-error")
    }
  })

  it("moves to the next box while typing, ignores letters and sends the code with the form", async () => {
    const onValueChange = vi.fn()
    const { view } = await renderWithAxe(<form><OtpField id="codigo" label="Código" length={4} onValueChange={onValueChange} /></form>)
    const user = userEvent.setup()
    await user.click(boxes()[0]!)
    await user.keyboard("1a23")
    expect(boxes().map((box) => (box as HTMLInputElement).value)).toEqual(["1", "2", "3", ""])
    expect(document.activeElement).toBe(boxes()[3])
    await user.keyboard("4")
    expect(onValueChange).toHaveBeenLastCalledWith("1234")
    expect(submitted(view.container.querySelector("form")!)).toEqual({ codigo: "1234" })
  })

  it("fills every box from a pasted code, without its spaces", async () => {
    const { view } = await renderWithAxe(<form><OtpField id="codigo" label="Código" name="code" /></form>)
    fireEvent.paste(view.getByRole("group"), { clipboardData: { getData: () => "482 193" } })
    expect(boxes().map((box) => (box as HTMLInputElement).value).join("")).toBe("482193")
    expect(submitted(view.container.querySelector("form")!)).toEqual({ code: "482193" })
  })

  it("names letter boxes as characters", async () => {
    await renderWithAxe(<OtpField id="acesso" label="Acesso" characters="alphanumeric" length={2} />)
    expect(boxes()[1]!.getAttribute("aria-label")).toBe("Carácter 2 de 2")
    expect(boxes()[0]!.getAttribute("inputmode")).toBe("text")
  })
})
