import { describe, expect, it } from "vitest"

import guide from "./components.mdx?raw"

/**
 * The "Which component" guide stays complete and true: every component the package exports has a
 * row, each row names the module that exports it, and each link opens an existing page.
 */

const sources = import.meta.glob<string>(["../components/*.tsx", "../templates/*.tsx", "!../components/*.stories.tsx", "!../components/*.test.tsx", "!../templates/*.stories.tsx", "!../templates/*.test.tsx"], { eager: true, query: "?raw", import: "default" })
const stories = import.meta.glob<string>(["../components/*.stories.tsx", "../templates/*.stories.tsx"], { eager: true, query: "?raw", import: "default" })

const moduleOf = (path: string) => `${path.includes("/templates/") ? "templates/" : ""}${path.split("/").at(-1)!.replace(/\.tsx$/, "")}`
const exportsOf = (source: string) => [
  ...[...source.matchAll(/^export\s*\{([^}]*)\}/gm)].flatMap((match) => match[1]!.split(",").map((name) => name.trim()).filter(Boolean)),
  ...[...source.matchAll(/^export (?:const|function) (\w+)/gm)].map((match) => match[1]!),
]
const modules = Object.fromEntries(Object.entries(sources).map(([path, source]) => [moduleOf(path), exportsOf(source)]))

/** A component (PascalCase) or a hook; not a constant, a class list or a helper. */
const isComponent = (name: string) => /^[A-Z][a-z]/.test(name) || /^use[A-Z]/.test(name)

/** Drawn inside another component, which has the row. */
const INSIDE = ["HeaderActions", "HeaderGlobalAction", "HeaderName", "ToastNotification"]
/** Kept for Medular's screens: the guide must not offer them. */
const COMPATIBILITY = ["Alert", "Badge"]

/** A part shares its family's name and its module: `DropdownMenuItem` of `DropdownMenu`. */
const isPart = (name: string, siblings: string[]) => siblings.some((other) => other !== name && name.startsWith(other) && /^[A-Z]/.test(name.slice(other.length)))

const sanitize = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
const pages = new Set(Object.values(stories).map((source) => sanitize(/title:\s*"([^"]+)"/.exec(source)![1]!)))

/** Every row: the components it links, with their pages, and the module it names. */
const rows = guide
  .split("\n")
  .filter((line) => line.startsWith("| ") && !line.startsWith("| I need") && !line.startsWith("| ---"))
  .map((line) => {
    const cells = line.split(" | ")
    return {
      line,
      links: [...line.matchAll(/\[`(\w+)`\]\(\?path=\/docs\/([a-z0-9-]+)--docs\)/g)].map((match) => ({ name: match[1]!, page: match[2]! })),
      module: /^`([a-z-/]+)` \|$/.exec(cells.at(-1)!)?.[1],
    }
  })

describe("Which component guide", () => {
  it("has rows, each with a module and at least one linked component", () => {
    expect(rows.length).toBeGreaterThan(40)
    expect(rows.filter((row) => !row.module || row.links.length === 0).map((row) => row.line)).toEqual([])
  })

  it("has a row for every component the package exports", () => {
    const linked = new Set(rows.flatMap((row) => row.links.map((link) => link.name)))
    const missing = Object.entries(modules).flatMap(([module, names]) =>
      names.filter((name) => isComponent(name) && (module.startsWith("templates/") || !isPart(name, names)) && !INSIDE.includes(name) && !COMPATIBILITY.includes(name) && !linked.has(name)).map((name) => `${name} (${module})`),
    )
    expect(missing).toEqual([])
  })

  it("names, in each row, the module that exports its components", () => {
    const wrong = rows.flatMap((row) => row.links.filter((link) => !modules[row.module!]?.includes(link.name)).map((link) => `${link.name} is not in ${row.module}`))
    expect(wrong).toEqual([])
  })

  it("links each component to an existing page", () => {
    const broken = rows.flatMap((row) => row.links.filter((link) => !pages.has(link.page)).map((link) => `${link.name}: ${link.page}`))
    expect(pages.size).toBeGreaterThan(10)
    expect(broken).toEqual([])
  })

  it("does not offer the names kept for Medular", () => {
    const offered = rows.flatMap((row) => row.links.map((link) => link.name)).filter((name) => COMPATIBILITY.includes(name))
    expect(offered).toEqual([])
  })
})
