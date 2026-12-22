// @vitest-environment jsdom
import { Plus } from "lucide-react"
import { describe, expect, it } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { Button } from "./button.js"
import { Loading, Skeleton } from "./feedback.js"
import { Alert, InlineNotification } from "./notification.js"
import { Badge, priorityTagType, Tag } from "./tag.js"

/** Actions and feedback, every kind and state, with axe. */

describe("Carbon button", () => {
  it("renders every kind, size and state accessibly, flat and square", async () => {
    for (const variant of ["primary", "secondary", "tertiary", "ghost", "danger", "danger-tertiary", "danger-ghost"] as const) {
      for (const size of ["sm", "md", "lg"] as const) {
        for (const disabled of [false, true]) {
          const { view, problems } = await renderWithAxe(<Button variant={variant} size={size} disabled={disabled}>Guardar</Button>)
          expect(problems, `${variant} ${size}${disabled ? " disabled" : ""}`).toEqual([])
          const button = view.getByRole("button")
          expect(button.className).not.toMatch(/\bshadow-(?!\[inset)|\brounded/)
        }
      }
    }
    const icon = await renderWithAxe(<Button size="icon-md" aria-label="Acrescentar"><Plus aria-hidden="true" /></Button>)
    expect(icon.problems).toEqual([])
  })

  it("keeps the screens' shadcn names as aliases, with 40 px as the default height", async () => {
    const { view } = await renderWithAxe(
      <>
        <Button>Por omissão</Button>
        <Button variant="default">Default</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Destructive</Button>
      </>,
    )
    const [plain, primary, outline, destructive] = view.getAllByRole("button")
    expect(plain!.className).toBe(primary!.className)
    expect(plain!.className).toMatch(/\bh-10\b/)
    expect(outline!.className).toMatch(/border-\[var\(--cds-button-tertiary\)\]/)
    expect(destructive!.className).toMatch(/bg-\[var\(--cds-button-danger-primary\)\]/)
  })

  it("leaves type to the caller, so a plain button in a form still submits", async () => {
    const { view } = await renderWithAxe(<form aria-label="Teste"><Button>Enviar</Button></form>)
    expect(view.getByRole("button").getAttribute("type")).toBeNull()
  })
})

describe("Carbon inline notification", () => {
  it("announces errors and states the rest politely, with title and message", async () => {
    for (const kind of ["error", "warning", "success", "info"] as const) {
      const { view, problems } = await renderWithAxe(<InlineNotification kind={kind} title="Título">Mensagem.</InlineNotification>)
      expect(problems, kind).toEqual([])
      expect(view.getByRole(kind === "error" ? "alert" : "status").textContent).toBe("TítuloMensagem.")
    }
    const closable = await renderWithAxe(<InlineNotification kind="success" title="Guardado." onClose={() => undefined} />)
    expect(closable.problems).toEqual([])
    expect(closable.view.getByRole("button", { name: "Fechar" })).toBeTruthy()
  })

  it("keeps Alert with the screens' tone prop", async () => {
    const { view } = await renderWithAxe(<Alert tone="warning" title="Atenção">Texto</Alert>)
    expect(view.getByRole("status").getAttribute("data-kind")).toBe("warning")
  })
})

describe("Carbon tag", () => {
  it("names every Manchester priority with filled, readable tags", async () => {
    expect(["vermelho", "laranja", "amarelo", "verde", "azul", "roxo", null].map(priorityTagType)).toEqual(["vermelho", "laranja", "amarelo", "verde", "azul", "gray", "gray"])
    for (const colour of ["vermelho", "laranja", "amarelo", "verde", "azul"] as const) {
      const { problems } = await renderWithAxe(<Tag type={colour}>Prioridade: {colour}</Tag>)
      expect(problems, colour).toEqual([])
    }
  })

  it("maps the Badge tones to Carbon tag colours, square", async () => {
    const { view } = await renderWithAxe(
      <>
        <Badge>Neutro</Badge>
        <Badge tone="brand">Marca</Badge>
        <Badge tone="warning">Aviso</Badge>
        <Badge tone="danger">Erro</Badge>
      </>,
    )
    expect(["Neutro", "Marca", "Aviso", "Erro"].map((text) => view.getByText(text).getAttribute("data-type"))).toEqual(["gray", "blue", "yellow", "red"])
    expect(view.getByText("Marca").className).not.toMatch(/rounded/)
  })
})

describe("Carbon loading and skeleton", () => {
  it("always gives loading a text for screen readers, and hides skeletons from them", async () => {
    const loading = await renderWithAxe(<Loading />)
    expect(loading.problems).toEqual([])
    expect(loading.view.getByRole("status").textContent).toBe("A carregar…")
    const skeleton = await renderWithAxe(<Skeleton className="h-4 w-40" />)
    expect(skeleton.view.container.firstElementChild?.getAttribute("aria-hidden")).toBe("true")
  })
})
