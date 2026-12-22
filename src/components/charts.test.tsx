// @vitest-environment jsdom
import { fireEvent, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { renderWithAxe } from "../testing/a11y.js"
import { chartColours } from "./chart-colours.js"
import { BarList, ColumnChart, LineChart, niceTicks, Sparkline, StatTile } from "./charts.js"

/** Charts on one axis, with a table of figures and an empty state. */
const days = ["01/11", "02/11", "03/11"]
const columns = [
  { key: "entradas", name: "Entradas", colour: chartColours.entries, values: [1000, 0, 2500] },
  { key: "saidas", name: "Saídas", colour: chartColours.exits, values: [200, 800, 0] },
]

describe("charts", () => {
  it("rounds axis ticks from zero to just above the largest value", () => {
    expect(niceTicks(0, 2500)).toEqual([0, 1000, 2000, 3000])
    expect(niceTicks(0, 84_200)).toEqual([0, 25_000, 50_000, 75_000, 100_000])
    expect(niceTicks(-500, 1500)).toEqual([-500, 0, 500, 1000, 1500])
    expect(niceTicks(0, 0)).toEqual([0, 1])
  })

  it("fits fractional ticks to the data when the axis does not start at zero", () => {
    const ticks = niceTicks(9.8, 13.1, { zero: false, fractional: true })
    expect(ticks[0]!).toBeLessThanOrEqual(9.8)
    expect(ticks.at(-1)!).toBeGreaterThanOrEqual(13.1)
    expect(ticks.length).toBeLessThanOrEqual(6)
    for (const tick of ticks) expect(Math.round(tick * 1e6) / 1e6).toBe(tick)
    expect(niceTicks(0.5, 2.5, { fractional: true })[0]).toBe(0)
    expect(niceTicks(7, 7, { zero: false, fractional: true }).length).toBeGreaterThan(1)
  })

  it("draws grouped columns named for assistive technology, with a legend, a hover tooltip and the table", async () => {
    const { problems, view } = await renderWithAxe(<ColumnChart label="Entradas e saídas por dia" categories={days} series={columns} unit="count" />)
    expect(problems).toEqual([])
    expect(screen.getByRole("img", { name: "Entradas e saídas por dia" })).toBeTruthy()
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Entradas", "Saídas"])
    // Bars of zero draw nothing; the rest are paths.
    expect(view.container.querySelectorAll("svg path[d^='M']").length).toBe(4)
    fireEvent.mouseEnter(view.container.querySelectorAll("svg g[tabindex]")[2]!)
    expect(screen.getByText("Entradas: 2500")).toBeTruthy()
    const table = screen.getByRole("table", { name: "Entradas e saídas por dia" })
    expect(within(table).getAllByRole("row").map((row) => row.textContent)).toEqual(["PeríodoEntradasSaídas", "01/111000200", "02/110800", "03/1125000"])
  })

  it("shows an empty state instead of a chart when the period has no movements", async () => {
    await renderWithAxe(<ColumnChart label="Vazio" categories={days} series={columns.map((s) => ({ ...s, values: [0, 0, 0] }))} unit="count" />)
    expect(screen.getByText("Sem movimentos neste período.")).toBeTruthy()
    expect(screen.queryByRole("img")).toBeNull()
  })

  it("draws one line without a legend, and its table", async () => {
    const { problems } = await renderWithAxe(<LineChart label="Saldo total" categories={days} series={{ key: "saldo", name: "Saldo", colour: chartColours.balance, values: [10_000, 9_200, 11_700] }} unit="count" />)
    expect(problems).toEqual([])
    expect(screen.getByRole("img", { name: "Saldo total" })).toBeTruthy()
    expect(screen.queryByRole("list")).toBeNull()
    expect(within(screen.getByRole("table")).getAllByRole("row")).toHaveLength(4)
  })

  it("draws a measured value with decimals, the axis fitted to the data, and its table", async () => {
    const { problems } = await renderWithAxe(<LineChart label="Hemoglobina (g/dL)" categories={days} series={{ key: "hb", name: "Hemoglobina", colour: chartColours.balance, values: [10.2, 11.5, 12.25] }} unit="decimal" zeroBased={false} />)
    expect(problems).toEqual([])
    expect(within(screen.getByRole("table")).getAllByRole("row").map((row) => row.textContent)).toEqual(["PeríodoHemoglobina", "01/1110,2", "02/1111,5", "03/1112,25"])
  })

  it("lists bars with value and share, and its table", async () => {
    const { problems } = await renderWithAxe(<BarList label="Entradas por categoria" colour={chartColours.entries} unit="count" rows={[{ label: "Consultas", value: 750 }, { label: "Vendas", value: 250 }]} />)
    expect(problems).toEqual([])
    expect(screen.getByRole("list", { name: "Entradas por categoria" }).textContent).toContain("750 · 75%")
    expect(screen.getByRole("table").textContent).toContain("Vendas25025%")
  })

  it("draws a trend line named for assistive technology, skipping columns without a value", async () => {
    const { problems, view } = await renderWithAxe(<Sparkline label="Peso: de 4,4 a 7,8 kg" values={[4.4, null, 6.7, 7.8]} />)
    expect(problems).toEqual([])
    expect(screen.getByRole("img", { name: "Peso: de 4,4 a 7,8 kg" })).toBeTruthy()
    const points = view.container.querySelector("polyline")!.getAttribute("points")!.split(" ")
    expect(points).toHaveLength(3)
    expect(points[0]!.split(",")[0]).toBe("3")
    expect(points[2]!.split(",")[0]).toBe("69")
    expect(view.container.querySelectorAll("circle")).toHaveLength(1)
  })

  it("draws no trend with fewer than two values, and a flat line when they are equal", async () => {
    const single = await renderWithAxe(<Sparkline label="Temperatura" values={[null, 36.8]} />)
    expect(single.view.container.querySelector("svg")).toBeNull()
    single.view.unmount()
    const { view } = await renderWithAxe(<Sparkline label="SpO2" values={[98, 98]} />)
    expect(view.container.querySelector("polyline")!.getAttribute("points")).toBe("3,10 69,10")
  })

  it("shows a stat with its change and says whether it is good", async () => {
    await renderWithAxe(<StatTile label="Saídas" value="32 300 CVE" delta={{ text: "+30% vs. período anterior", trend: "up", good: false }} />)
    const delta = screen.getByText("+30% vs. período anterior")
    expect(delta.className).toMatch(/support-error/)
    expect(delta.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true")
  })
})
