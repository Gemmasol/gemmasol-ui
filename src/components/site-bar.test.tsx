// @vitest-environment jsdom
import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu.js"
import { SiteBar, SiteBarAction } from "./site-bar.js"

/** The site bar: its sites, the current one, and the options beside them. */

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
  Element.prototype.setPointerCapture = vi.fn()
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
})

const Icon = () => <svg aria-hidden="true" />

describe("SiteBar", () => {
  it("lists the sites as links in a named navigation and marks the current one", async () => {
    const { problems } = await renderWithAxe(
      <SiteBar sites={[{ label: "Portal", href: "/portal" }, { label: "Área reservada", href: "/area", current: true }, { label: "Loja", href: "https://loja.example", external: true }]} />,
    )
    expect(problems).toEqual([])
    const nav = screen.getByRole("navigation", { name: "Sites" })
    const links = within(nav).getAllByRole("link")
    expect(links.map((link) => link.textContent)).toEqual(["Portal", "Área reservada", "Loja"])
    expect(links.map((link) => link.getAttribute("aria-current"))).toEqual([null, "true", null])
    expect(links[2]!.getAttribute("target")).toBe("_blank")
  })

  it("gives each option its name even when only the icon shows, as a link or a button", async () => {
    const { problems } = await renderWithAxe(
      <SiteBar sites={[{ label: "Portal", href: "/portal", current: true }]} actions={<><SiteBarAction label="Pesquisar" icon={<Icon />} /><SiteBarAction label="Entrar" icon={<Icon />} href="/entrar" /></>} />,
    )
    expect(problems).toEqual([])
    expect(screen.getByRole("button", { name: "Pesquisar" }).getAttribute("type")).toBe("button")
    expect(screen.getByRole("link", { name: "Entrar" }).getAttribute("href")).toBe("/entrar")
  })

  it("opens a menu when an option is its trigger", async () => {
    await renderWithAxe(
      <DropdownMenu>
        <DropdownMenuTrigger asChild><SiteBarAction label="Português" aria-label="Idioma: Português" /></DropdownMenuTrigger>
        <DropdownMenuContent><DropdownMenuItem>English</DropdownMenuItem></DropdownMenuContent>
      </DropdownMenu>,
    )
    const trigger = screen.getByRole("button", { name: "Idioma: Português" })
    await userEvent.setup().click(trigger)
    expect(await screen.findByRole("menuitem", { name: "English" })).toBeTruthy()
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
  })
})

describe("SiteBar on a narrow screen", () => {
  it("scrolls the tabs to the current site when they do not fit", async () => {
    const width = (element: HTMLElement) => (element.tagName === "NAV" ? 200 : 120)
    const client = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(function (this: HTMLElement) { return width(this) })
    const offsetWidth = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function (this: HTMLElement) { return width(this) })
    const offsetLeft = vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(function (this: HTMLElement) { return this.textContent === "Terceiro" ? 240 : 0 })
    await renderWithAxe(<SiteBar sites={[{ label: "Primeiro", href: "/1" }, { label: "Segundo", href: "/2" }, { label: "Terceiro", href: "/3", current: true }]} />)
    expect(screen.getByRole("navigation", { name: "Sites" }).scrollLeft).toBe(160)
    client.mockRestore(); offsetWidth.mockRestore(); offsetLeft.mockRestore()
  })
})
