// @vitest-environment jsdom
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Inbox } from "lucide-react"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { EmptyState, Modal, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableToolbar, Tabs, TabsContent, TabsList, TabsTrigger } from "./structure.js"

/** Modal kinds, line tabs, data table, toolbar and empty state. */

beforeAll(() => {
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
})

describe("Carbon modal", () => {
  it("confirms a transactional choice, cancels with Escape, and names its dialog", async () => {
    const user = userEvent.setup()
    const onPrimary = vi.fn()
    const onOpenChange = vi.fn()
    const { problems } = await renderWithAxe(
      <Modal open onOpenChange={onOpenChange} label="Doente Fictício" title="Cancelar marcação" description="A hora volta a ficar livre." primaryText="Cancelar marcação" secondaryText="Voltar" onPrimary={onPrimary} />,
    )
    expect(problems).toEqual([])
    const dialog = screen.getByRole("dialog", { name: "Cancelar marcação" })
    expect(dialog.textContent).toContain("Doente Fictício")
    await user.click(screen.getByRole("button", { name: "Cancelar marcação" }))
    expect(onPrimary).toHaveBeenCalledOnce()
    await user.keyboard("{Escape}")
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
  })

  it("makes the danger primary red, gives a passive modal no footer, and keeps 64 px footer buttons", async () => {
    await renderWithAxe(<Modal open onOpenChange={() => undefined} kind="danger" title="Remover bloqueio" primaryText="Remover" />)
    const remove = screen.getByRole("button", { name: "Remover" })
    expect(remove.getAttribute("data-kind")).toBe("danger")
    expect(remove.className).toMatch(/\bh-16\b/)
    await renderWithAxe(<Modal open onOpenChange={() => undefined} kind="passive" title="Atalhos de teclado">Texto</Modal>)
    expect(screen.queryByRole("button", { name: "Confirmar" })).toBeNull()
    expect(screen.getByRole("button", { name: "Fechar" })).toBeTruthy()
  })
})

describe("Carbon line tabs", () => {
  it("switch with the arrow keys and mark the active tab", async () => {
    const user = userEvent.setup()
    const { view, problems } = await renderWithAxe(
      <Tabs defaultValue="historico">
        <TabsList aria-label="Ficha clínica">
          <TabsTrigger value="historico">Histórico</TabsTrigger>
          <TabsTrigger value="evolucao">Evolução</TabsTrigger>
        </TabsList>
        <TabsContent value="historico">Entradas</TabsContent>
        <TabsContent value="evolucao">Sinais vitais</TabsContent>
      </Tabs>,
    )
    expect(problems).toEqual([])
    await user.click(view.getByRole("tab", { name: "Histórico" }))
    await user.keyboard("{ArrowRight}")
    const evolucao = view.getByRole("tab", { name: "Evolução" })
    expect(evolucao.getAttribute("aria-selected")).toBe("true")
    expect(evolucao.className).toMatch(/data-\[state=active\]:border-\[var\(--gds-interactive\)\]/)
    expect(view.getByRole("tabpanel").textContent).toBe("Sinais vitais")
  })
})

describe("Carbon data table", () => {
  it("renders rows at the chosen height with column labels for phones, and searches from the toolbar", async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    const { view, problems } = await renderWithAxe(
      <>
        <TableToolbar searchLabel="Pesquisar doentes" onSearch={onSearch}><button type="button">Novo doente</button></TableToolbar>
        <Table size="sm" stickyHeader>
          <TableHeader><TableRow><TableHead>Nome</TableHead><TableHead>N.º</TableHead></TableRow></TableHeader>
          <TableBody><TableRow><TableCell label="Nome">Doente Fictício</TableCell><TableCell label="N.º">1042</TableCell></TableRow></TableBody>
        </Table>
      </>,
    )
    expect(problems).toEqual([])
    expect(view.getByRole("table").className).toMatch(/\[&_td\]:h-8/)
    expect(view.getByRole("cell", { name: "1042" }).getAttribute("data-label")).toBe("N.º")
    await user.type(view.getByRole("searchbox", { name: "Pesquisar doentes" }), "ana")
    expect(onSearch).toHaveBeenLastCalledWith("ana")
  })

  it("shows a Carbon empty state with what to do next", async () => {
    const { view, problems } = await renderWithAxe(<EmptyState icon={<Inbox />} title="Ainda não há doentes" action={<button type="button">Registar doente</button>}>Registe o primeiro doente do centro.</EmptyState>)
    expect(problems).toEqual([])
    expect(view.getByRole("heading", { name: "Ainda não há doentes" })).toBeTruthy()
  })
})
