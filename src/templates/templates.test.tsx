// @vitest-environment jsdom
import { fireEvent } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { Breadcrumbs } from "./breadcrumbs.js"
import { CardGrid, FeatureCard, PersonCard, PricingCard, SplitImageCard, SplitImageCardSkeleton } from "./cards.js"
import { Faq } from "./faq.js"
import { HeroSlider } from "./hero-slider.js"
import { LinkList } from "./link-list.js"
import { MediaText } from "./media-text.js"
import { Section } from "./section.js"
import { SiteFooter } from "./site-footer.js"

const RouterLink = (props: React.ComponentProps<"a">) => <a data-router="" {...props} />

describe("website cards", () => {
  it("are one link each, named by the title alone, and no landmark", async () => {
    const { view, problems } = await renderWithAxe(<CardGrid><FeatureCard icon={<svg />} title="Serviços" description="Texto" href="#a" link={RouterLink} /><FeatureCard title="Sem ligação" /></CardGrid>)
    expect(problems).toEqual([])
    expect(view.getAllByRole("link").map((link) => [link.textContent, link.hasAttribute("data-router")])).toEqual([["Serviços", true]])
    expect(view.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual(["Serviços", "Sem ligação"])
    expect(view.queryAllByRole("region")).toEqual([])
    expect(view.getAllByRole("listitem")).toHaveLength(2)
  })

  it("show the first and last initials of a person without a photo", async () => {
    const { view } = await renderWithAxe(<><PersonCard name="Ana Maria Fortes" /><PersonCard name="Rui" /></>)
    expect([...view.container.querySelectorAll("[aria-hidden=true]")].map((node) => node.textContent)).toEqual(["AF", "R"])
  })

  it("read out what a plan does not include, and tag only the highlighted one", async () => {
    const { view } = await renderWithAxe(<><PricingCard name="Base" price="0" features={["Apoio", { text: "Relatórios", included: false }]} /><PricingCard highlighted name="Equipa" price="1" features={[]} /></>)
    expect(view.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["Apoio", "Não incluído: Relatórios"])
    expect(view.getAllByText("Recomendado")).toHaveLength(1)
  })

  it("makes the split card one named link and gives its loading shape a status", async () => {
    const { view, problems } = await renderWithAxe(<><SplitImageCard label="Crédito" title="Conheça os nossos créditos" description="Tudo sobre crédito." media={<img src="photo.png" alt="" />} href="#creditos" link={RouterLink} /><SplitImageCardSkeleton /></>)
    expect(problems).toEqual([])
    expect(view.getByRole("link", { name: "Saiba mais: Conheça os nossos créditos" }).hasAttribute("data-router")).toBe(true)
    expect(view.getByRole("status", { name: "A carregar cartão" })).toBeTruthy()
    expect(view.container.querySelectorAll('[data-slot="site-split-image-card-skeleton"] [data-slot="carbon-skeleton"]')).toHaveLength(8)
  })
})

describe("website sections", () => {
  it("are named by their heading", async () => {
    const { view } = await renderWithAxe(<Section title="Serviços" />)
    expect(view.getByRole("region", { name: "Serviços" })).toBeTruthy()
  })

  it("group the questions only when one opens at a time", async () => {
    const items = [{ question: "A?", answer: "a" }, { question: "B?", answer: "b" }]
    const names = (container: Element) => [...container.querySelectorAll("details")].map((node) => node.getAttribute("name"))
    expect(names((await renderWithAxe(<Faq items={items} />)).view.container)).toEqual([null, null])
    const [first, second] = names((await renderWithAxe(<Faq single items={items} />)).view.container)
    expect(first).toBeTruthy()
    expect(second).toBe(first)
  })

  it("use the framework's link in the path and the footer", async () => {
    const { view, problems } = await renderWithAxe(
      <>
        <Breadcrumbs link={RouterLink} items={[{ label: "Início", href: "#i" }, { label: "Artigo", href: "#a" }]} />
        <SiteFooter link={RouterLink} brand="Empresa" legal="© 2026" legalLinks={[{ label: "Termos", href: "#t" }]} columns={[{ title: "Empresa", links: [{ label: "Sobre", href: "#s" }] }]} />
      </>,
    )
    expect(problems).toEqual([])
    expect(view.getAllByRole("link").map((link) => [link.textContent, link.hasAttribute("data-router")])).toEqual([["Início", true], ["Sobre", true], ["Termos", true]])
    expect(view.getByText("Artigo").getAttribute("aria-current")).toBe("page")
  })
})

describe("link list", () => {
  it("names each link by its title alone, under the heading level asked", async () => {
    const { view, problems } = await renderWithAxe(<LinkList as="h2" link={RouterLink} items={[{ title: "Notícias", description: "Avisos.", href: "#n" }, { title: "Regulamentos", href: "#r" }]} />)
    expect(problems).toEqual([])
    expect(view.getAllByRole("link").map((link) => [link.textContent, link.hasAttribute("data-router")])).toEqual([["Notícias", true], ["Regulamentos", true]])
    expect(view.getAllByRole("heading", { level: 2 })).toHaveLength(2)
  })
})

describe("image and text", () => {
  it("puts the image first when it is at the left, so phones show it above the text", async () => {
    const order = async (mediaSide: "start" | "end") => [...(await renderWithAxe(<MediaText mediaSide={mediaSide} title="Título" media={<img src="x.png" alt="Foto" />} />)).view.container.querySelectorAll("img, h2")].map((node) => node.tagName)
    expect(await order("start")).toEqual(["IMG", "H2"])
    expect(await order("end")).toEqual(["H2", "IMG"])
  })
})

describe("hero slider", () => {
  const slides = [{ title: "Um", actions: <a href="#1">Ver um</a> }, { title: "Dois", label: "O segundo", actions: <a href="#2">Ver dois</a> }, { title: "Três" }]
  const setup = async (props: { interval?: number } = {}) => {
    Object.assign(Element.prototype, { scrollTo: vi.fn() })
    vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} })
    const { view, problems } = await renderWithAxe(<HeroSlider label="Destaques" slides={slides} {...props} />)
    const shown = () => [...view.container.querySelectorAll("[aria-roledescription=diapositivo]")].findIndex((slide) => !slide.hasAttribute("inert"))
    const progress = () => view.container.querySelector<HTMLElement>("[data-slot=site-hero-progress]")
    return { view, problems, shown, progress }
  }
  afterEach(() => vi.unstubAllGlobals())

  it("has one h1 and goes to the slide whose progress is pressed", async () => {
    const { view, problems, shown } = await setup()
    expect(problems).toEqual([])
    expect([...view.container.querySelectorAll("h1, h2")].map((node) => node.tagName)).toEqual(["H1", "H2", "H2"])
    fireEvent.click(view.getByRole("button", { name: "O segundo" }))
    expect(shown()).toBe(1)
    expect(view.getByRole("button", { name: "O segundo" }).getAttribute("aria-current")).toBe("true")
    expect(view.getByRole("button", { name: "Um" }).hasAttribute("aria-current")).toBe(false)
  })

  it("moves on when the progress is full, and goes round", async () => {
    const { shown, progress } = await setup({ interval: 5000 })
    expect(progress()!.style.animation).toContain("5000ms")
    for (const next of [1, 2, 0]) {
      // jsdom has no AnimationEvent, so React listens to the prefixed name there.
      fireEvent(progress()!, new Event("webkitAnimationEnd", { bubbles: true }))
      expect(shown()).toBe(next)
    }
  })

  it("waits for the pointer and can be paused", async () => {
    const { view, progress } = await setup()
    const state = () => progress()!.style.animationPlayState
    const slider = view.getByRole("region", { name: "Destaques" })
    expect(state()).toBe("running")
    fireEvent.pointerEnter(slider, { pointerType: "mouse" })
    expect(state()).toBe("paused")
    fireEvent.pointerLeave(slider)
    expect(state()).toBe("running")
    fireEvent.click(view.getByRole("button", { name: "Pausar" }))
    expect(state()).toBe("paused")
    expect(view.getByRole("button", { name: "Retomar" })).toBeTruthy()
  })

  it("does not move alone with interval 0, and is a plain hero with one slide", async () => {
    const { view, progress } = await setup({ interval: 0 })
    expect(progress()).toBeNull()
    expect(view.queryByRole("button", { name: "Pausar" })).toBeNull()
    const single = (await renderWithAxe(<HeroSlider label="Destaques" slides={slides.slice(0, 1)} />)).view
    expect(single.getByRole("heading", { level: 1, name: "Um" })).toBeTruthy()
    expect(single.queryByRole("button")).toBeNull()
  })
})
