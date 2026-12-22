// @vitest-environment jsdom
import userEvent from "@testing-library/user-event"
import { Pencil } from "lucide-react"
import { describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { Button } from "./button.js"
import { IconButton } from "./icon-button.js"

describe("button kinds beyond Carbon's", () => {
  it("renders soft and the inverse kinds in every state", async () => {
    for (const variant of ["soft", "inverse", "inverse-tertiary", "inverse-ghost"] as const) {
      const { view, problems } = await renderWithAxe(<><Button variant={variant}>A</Button><Button variant={variant} disabled>B</Button><Button variant={variant} loading>C</Button></>)
      expect(problems, variant).toEqual([])
      expect(view.getAllByRole("button").every((button) => button.dataset.kind === variant)).toBe(true)
    }
  })
})

describe("loading", () => {
  it("shows the spinner and its text, and cannot be pressed or submit again", async () => {
    const press = vi.fn()
    const submit = vi.fn((event: React.FormEvent) => event.preventDefault())
    const form = (loading: boolean) => <form aria-label="Teste" onSubmit={submit}><input aria-label="Nome" /><Button loading={loading} loadingText="A guardar…" onClick={press}>Guardar</Button></form>
    const { view, problems } = await renderWithAxe(form(true))
    const button = view.getByRole("button", { name: "A guardar…" })
    expect(problems).toEqual([])
    expect(button.getAttribute("aria-busy")).toBe("true")
    expect(button.querySelector("[data-slot=carbon-button-spinner]")).not.toBeNull()
    await userEvent.click(button, { pointerEventsCheck: 0 })
    await userEvent.type(view.getByRole("textbox"), "Ana{Enter}")
    expect(press).not.toHaveBeenCalled()
    expect(submit).not.toHaveBeenCalled()

    view.rerender(form(false))
    await userEvent.click(view.getByRole("button", { name: "Guardar" }))
    expect(press).toHaveBeenCalledOnce()
    expect(submit).toHaveBeenCalledOnce()
    expect(view.getByRole("button").hasAttribute("aria-busy")).toBe(false)
  })

  it("stays blocked when the caller also passes disabled={false}", async () => {
    const { view } = await renderWithAxe(<Button loading disabled={false}>Guardar</Button>)
    expect((view.getByRole("button") as HTMLButtonElement).disabled).toBe(true)
  })
})

describe("selected", () => {
  it("says on or off, and nothing on a button that is not a switch", async () => {
    const { view } = await renderWithAxe(<><Button variant="ghost" selected>Um</Button><Button variant="ghost" selected={false}>Dois</Button><Button variant="ghost">Três</Button></>)
    expect(view.getAllByRole("button").map((button) => button.getAttribute("aria-pressed"))).toEqual(["true", "false", null])
  })

  it("only sets the look on a link", async () => {
    const { view, problems } = await renderWithAxe(<Button asChild variant="ghost" selected><a href="#x" aria-current="page">Lista</a></Button>)
    const link = view.getByRole("link")
    expect(problems).toEqual([])
    expect(link.dataset.selected).toBe("true")
    expect(link.hasAttribute("aria-pressed")).toBe(false)
  })
})

describe("IconButton", () => {
  it("is named by its label, shows it as a tooltip on focus, and works on a link", async () => {
    vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} })
    const { view, problems } = await renderWithAxe(<><IconButton label="Alterar"><Pencil aria-hidden="true" /></IconButton><IconButton asChild label="Abrir"><a href="#x"><Pencil aria-hidden="true" /></a></IconButton></>)
    expect(problems).toEqual([])
    expect(view.getByRole("link", { name: "Abrir" })).toBeTruthy()
    await userEvent.tab()
    expect(document.activeElement).toBe(view.getByRole("button", { name: "Alterar" }))
    expect((await view.findByRole("tooltip")).textContent).toBe("Alterar")
    vi.unstubAllGlobals()
  })
})
