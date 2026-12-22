import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

import { carbonColors } from "./colors.js"

const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8")
const token = (name: string) => new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i").exec(tokens)?.[1]?.toLowerCase()

describe("Carbon colours as values", () => {
  it("equal the tokens they stand for", () => {
    expect(carbonColors.interactive).toBe(token("gds-interactive"))
    expect(carbonColors.gray100).toBe(token("gds-color-gray-100"))
    expect(carbonColors.white).toBe(token("gds-color-white") ?? "#ffffff")
  })
})
