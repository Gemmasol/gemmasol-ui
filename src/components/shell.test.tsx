// @vitest-environment jsdom
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Bell, CalendarDays, Search, Users } from "lucide-react"
import { afterEach, beforeAll, describe, expect, it } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { HeaderActions, HeaderGlobalAction, HeaderName, HeaderSearch, ShellHeader, SideNav, SideNavDivider, SideNavDrawer, SideNavItems, SideNavLink } from "./shell.js"
import { SIDE_NAV_STORAGE_KEY } from "./side-nav-state.js"

/** Dark header, side navigation with the active rule, drawer below `lg`. */

function Links() {
  return (
    <nav aria-label="Principal">
      <SideNavItems>
        <SideNavLink href="#agenda" active icon={<CalendarDays />}>Agenda</SideNavLink>
        <SideNavLink href="#doentes" icon={<Users />}>Doentes</SideNavLink>
        <SideNavDivider />
        <SideNavLink href="#definicoes">Definições</SideNavLink>
      </SideNavItems>
    </nav>
  )
}

beforeAll(() => {
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
})

describe("Carbon UI shell", () => {
  it("draws a grey 100 header with named actions and a labelled search, hidden in print", async () => {
    const { problems } = await renderWithAxe(
      <ShellHeader>
        <HeaderName href="#inicio">Produto</HeaderName>
        <form role="search"><HeaderSearch label="Pesquisar doentes" name="q" icon={<Search />} /></form>
        <HeaderActions>
          <HeaderGlobalAction aria-label="Notificações, 3 por ler" badge><Bell aria-hidden="true" /></HeaderGlobalAction>
        </HeaderActions>
      </ShellHeader>,
    )
    expect(problems).toEqual([])
    const header = screen.getByRole("banner")
    expect(header.className).toMatch(/gds-color-gray-100/)
    expect(header.className).toMatch(/print:hidden/)
    expect(screen.getByRole("button", { name: "Notificações, 3 por ler" }).getAttribute("type")).toBe("button")
    expect(screen.getByRole("searchbox", { name: "Pesquisar doentes" }).getAttribute("name")).toBe("q")
  })

  it("marks only the active link as the current page, with the left rule", async () => {
    const { problems } = await renderWithAxe(<SideNav><Links /></SideNav>)
    expect(problems).toEqual([])
    const agenda = screen.getByRole("link", { name: "Agenda" })
    expect(agenda.getAttribute("aria-current")).toBe("page")
    expect(agenda.className).toMatch(/data-active:before:bg-\[var\(--gds-border-interactive\)\]/)
    expect(screen.getByRole("link", { name: "Doentes" }).getAttribute("aria-current")).toBeNull()
    expect(document.querySelector("[data-slot=carbon-side-nav-divider]")?.getAttribute("aria-hidden")).toBe("true")
  })

  it("opens the drawer from the menu button and closes it on Escape and when a link is followed", async () => {
    const user = userEvent.setup()
    const { problems } = await renderWithAxe(<ShellHeader><SideNavDrawer><Links /></SideNavDrawer></ShellHeader>)
    expect(problems).toEqual([])
    await user.click(screen.getByRole("button", { name: "Abrir menu" }))
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeTruthy()
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("dialog")).toBeNull()

    await user.click(screen.getByRole("button", { name: "Abrir menu" }))
    await user.click(screen.getByRole("button", { name: "Fechar menu" }))
    expect(screen.queryByRole("dialog")).toBeNull()

    await user.click(screen.getByRole("button", { name: "Abrir menu" }))
    await user.click(screen.getByRole("link", { name: "Doentes" }))
    expect(screen.queryByRole("dialog")).toBeNull()
  })
  describe("collapsible rail", () => {
    afterEach(() => {
      delete document.documentElement.dataset.sideNav
      localStorage.clear()
    })

    const rail = () => (
      <SideNav collapsible>
        <nav aria-label="Principal">
          <SideNavItems>
            <SideNavLink href="#agenda" active icon={<CalendarDays />} label="Agenda">Agenda</SideNavLink>
          </SideNavItems>
        </nav>
      </SideNav>
    )

    it("collapses to icons and back, remembering the choice on the page and in the browser", async () => {
      const user = userEvent.setup()
      const { problems } = await renderWithAxe(rail())
      expect(problems).toEqual([])
      const toggle = screen.getByRole("button", { name: "Recolher menu" })
      expect(toggle.getAttribute("aria-expanded")).toBe("true")
      await user.click(toggle)
      expect(document.documentElement.dataset.sideNav).toBe("collapsed")
      expect(localStorage.getItem(SIDE_NAV_STORAGE_KEY)).toBe("collapsed")
      expect(screen.getByRole("button", { name: "Expandir menu" }).getAttribute("aria-expanded")).toBe("false")
      // The label stays in the link for screen readers; the rail only clips it.
      expect(screen.getByRole("link", { name: "Agenda" })).toBeTruthy()
      await user.click(screen.getByRole("button", { name: "Expandir menu" }))
      expect(document.documentElement.dataset.sideNav).toBeUndefined()
      expect(localStorage.getItem(SIDE_NAV_STORAGE_KEY)).toBe("expanded")
    })

    it("opens collapsed when the page started collapsed, and shows the label as a tooltip on focus", async () => {
      const user = userEvent.setup()
      document.documentElement.dataset.sideNav = "collapsed"
      await renderWithAxe(rail())
      expect(screen.getByRole("button", { name: "Expandir menu" })).toBeTruthy()
      await user.tab()
      expect((await screen.findByRole("tooltip")).textContent).toContain("Agenda")
    })

    it("has no toggle unless collapsible", async () => {
      await renderWithAxe(<SideNav><nav aria-label="Principal" /></SideNav>)
      expect(screen.queryByRole("button", { name: /menu/ })).toBeNull()
    })
  })
});
