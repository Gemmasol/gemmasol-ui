// @vitest-environment jsdom
import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { OverflowMenu } from "./dropdown-menu.js"
import { ListTile } from "./list-tile.js"

/** The overflow menu: how it opens, what its items are, what a choice does. */

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
  Element.prototype.setPointerCapture = vi.fn()
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
})

const Icon = () => <svg aria-hidden="true" data-testid="icon" />

function renderMenu(onDelete = vi.fn(), onEdit = vi.fn()) {
  return renderWithAxe(
    <OverflowMenu
      label="Ações de Ana Fortes"
      items={[
        { label: "Ver", icon: <Icon />, href: "#ver" },
        { label: "Editar", icon: <Icon />, description: "Nome e contactos", onSelect: onEdit },
        { label: "Arquivar", disabled: true },
        { label: "Eliminar", icon: <Icon />, danger: true, onSelect: onDelete },
      ]}
    />,
  )
}

describe("OverflowMenu", () => {
  it("is a named button that opens a menu of items, with a line before the destructive one", async () => {
    const { problems } = await renderMenu()
    expect(problems).toEqual([])
    const trigger = screen.getByRole("button", { name: "Ações de Ana Fortes" })
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu")

    await userEvent.setup().click(trigger)
    const menu = await screen.findByRole("menu")
    const items = within(menu).getAllByRole("menuitem")
    expect(items.map((item) => item.textContent)).toEqual(["Ver", "EditarNome e contactos", "Arquivar", "Eliminar"])
    expect(items[0]!.tagName).toBe("A")
    expect(items[0]!.getAttribute("href")).toBe("#ver")
    expect(items[2]!.getAttribute("aria-disabled")).toBe("true")
    expect(items[3]!.hasAttribute("data-danger")).toBe(true)
    expect(items[1]!.hasAttribute("data-danger")).toBe(false)
    const separator = within(menu).getByRole("separator")
    expect(separator.nextElementSibling).toBe(items[3])
  })

  it("runs the chosen action from the keyboard, closes and gives focus back to the button", async () => {
    const onDelete = vi.fn()
    await renderMenu(onDelete)
    const user = userEvent.setup()
    const trigger = screen.getByRole("button", { name: "Ações de Ana Fortes" })
    trigger.focus()
    await user.keyboard("{Enter}")
    await screen.findByRole("menu")
    expect(document.activeElement?.textContent).toBe("Ver")
    // Arquivar is disabled: ↓ skips it.
    await user.keyboard("{ArrowDown}{ArrowDown}")
    expect(document.activeElement?.textContent).toBe("Eliminar")
    await user.keyboard("{Enter}")
    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole("menu")).toBeNull()
    expect(document.activeElement).toBe(trigger)
  })

  it("has no accessibility problem while open", async () => {
    const { view } = await renderMenu()
    await userEvent.setup().click(screen.getByRole("button", { name: "Ações de Ana Fortes" }))
    await screen.findByRole("menu")
    const axe = (await import("axe-core")).default
    const result = await axe.run(document.body, { rules: { region: { enabled: false } } })
    expect(result.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical").map((violation) => violation.id)).toEqual([])
    view.unmount()
  })
})

describe("ListTile", () => {
  it("renders the element asked for, with its parts and the danger mark", async () => {
    const { view, problems } = await renderWithAxe(
      <ul>
        <ListTile as="li" title="Ana Fortes" description="Administração" leading={<Icon />} trailing="Ativo" danger />
      </ul>,
    )
    expect(problems).toEqual([])
    const item = view.getByRole("listitem")
    expect(item.hasAttribute("data-danger")).toBe(true)
    expect(item.textContent).toBe("Ana FortesAdministraçãoAtivo")
  })
})
