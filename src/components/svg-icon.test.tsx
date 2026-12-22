// @vitest-environment jsdom
import { readdirSync } from "node:fs"
import { screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { axeViolations, renderWithAxe } from "../testing/a11y.js"
import { svgIconLoaders, svgIconTones } from "../icons/generated/registry.js"
import { SvgIcon, svgIconHasSecondaryTone } from "./svg-icon.js"

describe("SvgIcon", () => {
  it("finds every local SVG by name and records its secondary tone", () => {
    const sourceNames = readdirSync("src/icons/svg").filter((file) => file.endsWith(".svg")).map((file) => file.slice(0, -4)).sort()
    expect(Object.keys(svgIconLoaders).sort()).toEqual(sourceNames)
    expect(Object.keys(svgIconTones).sort()).toEqual(sourceNames)
    expect(sourceNames).toEqual([
      "calendar", "calendar-duotone", "credit-card", "credit-card-duotone",
      "document", "document-duotone", "shield", "shield-duotone",
    ])
    for (const name of ["calendar", "credit-card", "document", "shield"] as const) {
      expect(svgIconHasSecondaryTone(name)).toBe(false)
      expect(svgIconHasSecondaryTone(`${name}-duotone`)).toBe(true)
    }
  })

  it("loads a named icon and exposes an accessible label", async () => {
    const { problems } = await renderWithAxe(<SvgIcon name="credit-card-duotone" label="Cartão de crédito" size={40} secondaryTone="purple" />)
    expect(problems).toEqual([])
    await waitFor(() => expect(document.querySelector('svg[data-slot="gds-svg-icon"]')).toBeTruthy())
    const icon = screen.getByRole("img", { name: "Cartão de crédito" })
    expect(icon.tagName.toLowerCase()).toBe("svg")
    expect(icon.getAttribute("data-secondary-tone")).toBe("true")
    expect(icon.getAttribute("width")).toBe("40")
    expect(icon.style.getPropertyValue("--gds-svg-secondary")).toBe("purple")
    expect(icon.querySelector('[data-tone="secondary"]')).toBeTruthy()
    expect(await axeViolations(document.body)).toEqual([])
  })

  it("keeps an icon decorative when the surrounding text names it", async () => {
    const { view, problems } = await renderWithAxe(<p><SvgIcon name="calendar" /> Calendário</p>)
    expect(problems).toEqual([])
    await waitFor(() => expect(view.container.querySelector("svg")).toBeTruthy())
    const icon = view.container.querySelector("svg")!
    expect(icon.getAttribute("aria-hidden")).toBe("true")
    expect(icon.hasAttribute("data-secondary-tone")).toBe(false)
  })
})
