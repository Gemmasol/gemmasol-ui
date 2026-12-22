// @vitest-environment jsdom
import { act, cleanup, fireEvent, render } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { ToastNotification, ToastProvider, useToast, type ToastOptions } from "./toast.js"

describe("Carbon toast notification", () => {
  it("renders every kind accessibly, announced politely, with title, message and caption", async () => {
    for (const kind of ["default", "info", "warning", "success"] as const) {
      const { view, problems } = await renderWithAxe(<ToastNotification kind={kind} title="Título" caption="10:30" onClose={() => undefined}>Mensagem.</ToastNotification>)
      expect(problems, kind).toEqual([])
      const toast = view.getByRole("status")
      expect(toast.getAttribute("data-kind")).toBe(kind)
      expect(toast.textContent).toBe("TítuloMensagem.10:30")
      expect(view.getByRole("button", { name: "Fechar" })).toBeTruthy()
    }
  })

  it("is neutral by default", async () => {
    const { view } = await renderWithAxe(<ToastNotification title="Pronto" />)
    expect(view.getByRole("status").getAttribute("data-kind")).toBe("default")
  })
})

describe("ToastProvider and useToast", () => {
  beforeEach(() => {
    cleanup()
    vi.useFakeTimers()
  })
  afterEach(() => vi.useRealTimers())

  function Trigger(options: ToastOptions) {
    const { toast } = useToast()
    return <button type="button" onClick={() => toast(options)}>Mostrar</button>
  }

  it("shows a toast and closes it after its timeout", () => {
    const view = render(<ToastProvider><Trigger kind="success" title="Marcação guardada." timeout={3000} /></ToastProvider>)
    fireEvent.click(view.getByRole("button", { name: "Mostrar" }))
    expect(view.getByRole("status").textContent).toBe("Marcação guardada.")
    act(() => vi.advanceTimersByTime(2999))
    expect(view.queryByRole("status")).not.toBeNull()
    act(() => vi.advanceTimersByTime(1))
    expect(view.queryByRole("status")).toBeNull()
  })

  it("pauses while hovered, stays with timeout 0, and closes with the button", () => {
    const view = render(<ToastProvider><Trigger title="Lembrete" timeout={1000} /></ToastProvider>)
    fireEvent.click(view.getByRole("button", { name: "Mostrar" }))
    fireEvent.mouseEnter(view.getByRole("status").parentElement!)
    act(() => vi.advanceTimersByTime(5000))
    expect(view.queryByRole("status")).not.toBeNull()
    fireEvent.click(view.getByRole("button", { name: "Fechar" }))
    expect(view.queryByRole("status")).toBeNull()

    cleanup()
    const sticky = render(<ToastProvider><Trigger title="Fixo" timeout={0} /></ToastProvider>)
    fireEvent.click(sticky.getByRole("button", { name: "Mostrar" }))
    act(() => vi.advanceTimersByTime(60_000))
    expect(sticky.queryByRole("status")).not.toBeNull()
  })

  it("fails loudly outside the provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<Trigger title="x" />)).toThrow("ToastProvider")
  })
})
