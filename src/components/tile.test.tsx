// @vitest-environment jsdom
import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { GradientTile, Tile } from "./tile.js"

/** The tile is a flat white surface, named by its title. */
describe("Carbon tile", () => {
  it("names its section by the title and keeps actions on the heading row", async () => {
    const { problems } = await renderWithAxe(<Tile title="Bloqueios" description="Deste dia." actions={<a href="#x">Alterar</a>}><p>Ausência 09:00–10:00</p></Tile>)
    expect(problems).toEqual([])
    const region = screen.getByRole("region", { name: "Bloqueios" })
    expect(region.className).toMatch(/gds-layer-01/)
    expect(region.className).not.toMatch(/rounded|border/)
    expect(screen.getByRole("link", { name: "Alterar" })).toBeTruthy()
  })

  it("renders a plain surface without a heading", async () => {
    const { view } = await renderWithAxe(<Tile>Só conteúdo</Tile>)
    expect(view.container.querySelector("section")?.getAttribute("aria-labelledby")).toBeNull()
  })
})

describe("Carbon gradient tile", () => {
  it("names its section by the title, on Carbon blue with white text and square corners", async () => {
    const { problems } = await renderWithAxe(
      <GradientTile title="Pronto para deixar o papel na gaveta?" description="Mostramos o Produto em 30 minutos." actions={<a href="#x">Pedir adesão</a>} align="center" />,
    )
    expect(problems).toEqual([])
    const region = screen.getByRole("region", { name: "Pronto para deixar o papel na gaveta?" })
    expect(region.getAttribute("data-slot")).toBe("carbon-gradient-tile")
    expect(region.className).toMatch(/gds-text-on-color/)
    expect(region.className).not.toMatch(/rounded/)
    expect(screen.getByRole("link", { name: "Pedir adesão" })).toBeTruthy()
  })
})
