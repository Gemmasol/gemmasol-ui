// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { Modal, type ModalStatus } from "./structure.js"

const modal = (status?: ModalStatus) => <Modal open onOpenChange={() => {}} title="Sair sem guardar?" description="Perde as alterações." status={status} />
const part = (name: string) => document.querySelector(`[data-slot=${name}]`)

afterEach(cleanup)

describe("Modal status", () => {
  it("is neutral by default, with no icon", () => {
    const view = render(modal())
    expect(view.getByRole("dialog", { name: "Sair sem guardar?" }).getAttribute("data-status")).toBe("neutral")
    expect(part("carbon-modal-status-icon")).toBeNull()
  })

  it("marks the panel and the backdrop, says the status before the title, and stays accessible", async () => {
    for (const [status, text] of [["info", "Informação"], ["success", "Sucesso"], ["warning", "Aviso"], ["danger", "Perigo"]] as const) {
      const { view, problems } = await renderWithAxe(modal(status))
      expect(problems, status).toEqual([])
      expect(view.getByRole("dialog", { name: `${text}: Sair sem guardar?` }).getAttribute("data-status")).toBe(status)
      expect(part("carbon-modal-overlay")?.getAttribute("data-status")).toBe(status)
      expect(part("carbon-modal-status-icon")).not.toBeNull()
      cleanup()
    }
  })
})

describe("Modal footer", () => {
  it("takes a third action that does not close the modal by itself", () => {
    const onTertiary = vi.fn()
    const onOpenChange = vi.fn()
    const view = render(<Modal open onOpenChange={onOpenChange} title="Passo 2" tertiaryText="Anterior" onTertiary={onTertiary} />)
    fireEvent.click(view.getByRole("button", { name: "Anterior" }))
    expect(onTertiary).toHaveBeenCalledOnce()
    expect(onOpenChange).not.toHaveBeenCalled()
  })
})
