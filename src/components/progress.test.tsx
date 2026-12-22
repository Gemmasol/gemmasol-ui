// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { ProgressIndicator, StepList } from "./progress.js"

const steps = [
  { label: "Os seus dados", state: "complete" as const },
  { label: "A sua unidade", state: "invalid" as const },
  { label: "O seu pedido", state: "incomplete" as const },
  { label: "Rever e enviar", state: "incomplete" as const, disabled: true },
]

describe("Carbon progress indicator", () => {
  it("marks the current step and names each step's state for screen readers", async () => {
    const { problems } = await renderWithAxe(<ProgressIndicator aria-label="Passos do pedido" steps={steps} currentIndex={2} />)
    expect(problems).toEqual([])
    const items = screen.getByRole("navigation", { name: "Passos do pedido" }).querySelectorAll("li")
    expect(items).toHaveLength(4)
    expect(items[2].getAttribute("aria-current")).toBe("step")
    expect(items[0].textContent).toContain("concluído")
    expect(items[1].textContent).toContain("por corrigir")
    expect(items[0].querySelector("[data-progress-line]")?.className).toMatch(/gds-interactive/)
    expect(items[3].querySelector("[data-progress-line]")?.className).toMatch(/gds-border-subtle/)
  })

  it("lets the visitor go back to a step it can reach, never to the current or a disabled one", async () => {
    const onSelect = vi.fn()
    const { problems } = await renderWithAxe(<ProgressIndicator aria-label="Passos" steps={steps} currentIndex={2} onSelect={onSelect} />)
    expect(problems).toEqual([])
    fireEvent.click(screen.getByRole("button", { name: /A sua unidade/ }))
    expect(onSelect).toHaveBeenCalledWith(1)
    expect(screen.getAllByRole("button")).toHaveLength(2)
  })

  it("keeps steps past reachableIndex as plain text, not buttons", async () => {
    const plain = steps.map((step) => ({ ...step, disabled: false }))
    await renderWithAxe(<ProgressIndicator aria-label="Passos" steps={plain} currentIndex={0} reachableIndex={1} onSelect={() => {}} />)
    expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual([expect.stringContaining("A sua unidade")])
  })
})

describe("Carbon step list", () => {
  it("is an ordered list with numbered steps, titles and descriptions", async () => {
    const { problems, view } = await renderWithAxe(
      <StepList steps={[{ title: "Envia o pedido", description: "Cerca de 2 minutos." }, { title: "Analisamos o pedido" }]} />,
    )
    expect(problems).toEqual([])
    const items = view.container.querySelectorAll("ol > li")
    expect(items).toHaveLength(2)
    expect(items[0].textContent).toContain("1")
    expect(items[0].textContent).toContain("Cerca de 2 minutos.")
    expect(view.container.innerHTML).not.toMatch(/rounded/)
  })
})
