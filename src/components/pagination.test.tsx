// @vitest-environment jsdom
import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { Pagination, paginationStatus } from "./pagination.js"

/** Classic pagination text with previous and next only. */
describe("Carbon pagination", () => {
  it("says the page, the page count and the total, and offers only previous and next", async () => {
    const { problems } = await renderWithAxe(<Pagination page={1} pageCount={100} total={2534} nextHref="?pagina=2" />)
    expect(problems).toEqual([])
    expect(screen.getByRole("navigation", { name: "Paginação" }).textContent).toContain("Página 1 de 100 · 2534 resultados")
    expect((screen.getByRole("button", { name: "Página anterior" }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByRole("link", { name: "Página seguinte" }).getAttribute("href")).toBe("?pagina=2")
    expect(screen.getAllByRole("link")).toHaveLength(1)
  })

  it("counts in the singular and never shows page 0 of 0", () => {
    expect(paginationStatus(1, 1, 1)).toBe("Página 1 de 1 · 1 resultado")
    expect(paginationStatus(1, 0, 0)).toBe("Página 1 de 1 · 0 resultados")
    expect(paginationStatus(3, 12, 25_340)).toBe("Página 3 de 12 · 25\u00a0340 resultados")
  })
})
