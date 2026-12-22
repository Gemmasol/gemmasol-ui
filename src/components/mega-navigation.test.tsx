// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeAll, describe, expect, it } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { MegaNavigation, type MegaNavigationItem } from "./mega-navigation.js"

const items: readonly MegaNavigationItem[] = [
  {
    label: "Cuidados",
    current: true,
    sections: [
      { title: "Hoje", links: [{ label: "Agenda", href: "#agenda", description: "Marcações do centro." }] },
      { title: "Doentes", links: [{ label: "Lista de doentes", href: "#doentes" }] },
    ],
    feature: { overline: "Atalho", label: "Sala de espera", href: "#sala", description: "Ver quem aguarda atendimento." },
    footer: { text: "Trabalho clínico diário.", link: { label: "Abrir cuidados", href: "#cuidados" } },
  },
  { label: "Definições", href: "#definicoes" },
]

const navigation = () => <MegaNavigation brand="Produto" brandHref="#inicio" items={items} action={{ label: "Nova consulta", href: "#nova" }} />

beforeAll(() => {
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
  globalThis.requestAnimationFrame ??= (callback: FrameRequestCallback) => window.setTimeout(() => callback(performance.now()), 0)
})

describe("Carbon mega navigation", () => {
  it("applies an optional class to the inner bar wrapper", () => {
    const { container, rerender } = render(navigation())
    const wrapper = () => container.querySelector<HTMLElement>("[data-slot=carbon-mega-navigation-container]")

    expect(wrapper()?.classList.contains("container")).toBe(false)
    rerender(<MegaNavigation brand="Produto" brandHref="#inicio" items={items} containerClassName="container mx-auto" />)
    expect(wrapper()?.classList.contains("container")).toBe(true)
    expect(wrapper()?.classList.contains("mx-auto")).toBe(true)
    expect(wrapper()?.closest("header")?.classList.contains("container")).toBe(false)
  })

  it("names the navigation, marks the current group and opens its grouped panel", async () => {
    const user = userEvent.setup()
    const { problems } = await renderWithAxe(navigation())
    expect(problems).toEqual([])
    expect(screen.getByRole("navigation", { name: "Navegação principal" })).toBeTruthy()
    const trigger = screen.getByRole("button", { name: "Cuidados" })
    expect(trigger.className).toContain("after:scale-x-100")
    await user.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    const panel = screen.getByRole("region", { name: "Menu Cuidados" })
    expect(within(panel).getByRole("heading", { name: "Hoje" })).toBeTruthy()
    expect(within(panel).getByRole("link", { name: /Sala de espera/ })).toBeTruthy()
  })

  it("supports Arrow Down, Escape with focus return, and outside close", async () => {
    const user = userEvent.setup()
    await renderWithAxe(navigation())
    const trigger = screen.getByRole("button", { name: "Cuidados" })
    trigger.focus()
    await user.keyboard("{ArrowDown}")
    expect(await screen.findByRole("region", { name: "Menu Cuidados" })).toBeTruthy()
    expect(document.activeElement?.textContent).toContain("Agenda")
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("region", { name: "Menu Cuidados" })).toBeNull()
    expect(document.activeElement).toBe(trigger)

    await user.click(trigger)
    const backdrop = document.querySelector<HTMLElement>("[data-slot=carbon-mega-navigation-backdrop]")
    expect(trigger.closest("header")?.contains(backdrop)).toBe(false)
    await user.click(backdrop as HTMLElement)
    expect(screen.queryByRole("region", { name: "Menu Cuidados" })).toBeNull()

    await user.hover(trigger)
    expect(await screen.findByRole("region", { name: "Menu Cuidados" })).toBeTruthy()
    await user.unhover(trigger)
    await waitFor(() => expect(screen.queryByRole("region", { name: "Menu Cuidados" })).toBeNull())
  })

  it("renders the same groups and primary action in the mobile panel and closes after navigation", async () => {
    const user = userEvent.setup()
    await renderWithAxe(navigation())
    await user.click(screen.getByRole("button", { name: "Abrir menu" }))
    const dialog = screen.getByRole("dialog", { name: "Menu" })
    expect(within(dialog).getByRole("link", { name: "Nova consulta" })).toBeTruthy()
    await user.click(within(dialog).getByText("Cuidados"))
    expect(within(dialog).getByRole("link", { name: /Sala de espera/ }).getAttribute("href")).toBe("#sala")
    await user.click(within(dialog).getByRole("link", { name: "Agenda" }))
    expect(screen.queryByRole("dialog", { name: "Menu" })).toBeNull()
  })

  it("switches a transparent surface and reversed brand to light at scroll or mobile open", async () => {
    const user = userEvent.setup()
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 })
    const { container } = render(
      <MegaNavigation
        variant="transparent"
        brand="Marca normal"
        brandReversed="Marca invertida"
        brandHref="#inicio"
        items={items}
      />,
    )

    const header = container.querySelector<HTMLElement>("[data-slot=carbon-mega-navigation]")
    expect(header?.dataset.surface).toBe("transparent")
    expect(screen.getByRole("link", { name: "Marca invertida" })).toBeTruthy()

    Object.defineProperty(window, "scrollY", { configurable: true, value: 1 })
    fireEvent.scroll(window)
    await waitFor(() => expect(header?.dataset.surface).toBe("light"))
    expect(screen.getByRole("link", { name: "Marca normal" })).toBeTruthy()

    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 })
    fireEvent.scroll(window)
    await waitFor(() => expect(header?.dataset.surface).toBe("transparent"))
    await user.click(within(container).getByRole("button", { name: "Abrir menu" }))
    expect(header?.dataset.surface).toBe("light")
    expect(header?.querySelector("a")?.textContent).toBe("Marca normal")
  })

  it("uses the framework's link for every link when given", async () => {
    const RouterLink = (props: React.ComponentProps<"a">) => <a data-router="" {...props} />
    const { view } = await renderWithAxe(<MegaNavigation link={RouterLink} brand="Produto" brandHref="#inicio" items={items} action={{ label: "Nova consulta", href: "#nova" }} />)
    const links = [...view.container.querySelectorAll("a")]
    expect(links.length).toBeGreaterThan(1)
    expect(links.every((link) => link.hasAttribute("data-router"))).toBe(true)
  })
})
