import { describe, expect, it } from "vitest"

import { sections, useCases } from "../../scripts/site/content.mjs"
import { buildSite, describeStorybook, parseGuide } from "../../scripts/site/pages.mjs"
import { productTitle } from "../../.storybook/title.js"
import guide from "./components.mdx?raw"

/** The static pages published beside Storybook follow the "Which component" guide. */

const base = "https://example.test/ui/"
const parsed = parseGuide(guide)
const rows = parsed.flatMap((section) => section.rows)

describe("static pages", () => {
  it("have a Portuguese use case for every row of the guide, and none left over", () => {
    expect(Object.keys(useCases).sort()).toEqual(rows.map((row) => row.links[0]!.name).sort())
    expect(Object.keys(sections).sort()).toEqual(parsed.map((section) => section.title).sort())
  })

  it("list every component of the guide", () => {
    const files = buildSite({ base, guide })
    for (const { name, path } of rows.flatMap((row) => row.links)) {
      expect(files["componentes/index.html"]).toContain(`>${name}</a>`)
      expect(files["llms.txt"]).toContain(`[\`${name}\`](${base}${path})`)
    }
    expect(files["componentes/index.html"]).not.toContain("undefined")
  })

  it("offer the company's and the maintainer's contact", () => {
    const files = buildSite({ base, guide })
    for (const file of ["componentes/index.html", "desenvolvimento/index.html", "llms.txt"]) {
      for (const contact of ["contact@gemmasol.cv", "hello@maxwellsr.com", "https://maxwellsr.com"]) expect(files[file]).toContain(contact)
    }
  })

  it("put in the sitemap only pages that exist", () => {
    const files = buildSite({ base, guide })
    const paths = [...files["sitemap.xml"]!.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]!.replace(base, ""))
    expect(paths.filter((path) => path && !files[`${path}index.html`])).toEqual([])
    expect(paths).toHaveLength(3)
  })

  it("describe Storybook's page, and fail if its shape changes", () => {
    const html = describeStorybook("<head><title>storybook - Storybook</title></head><body></body>", base)
    expect(html).toContain('<meta name="description"')
    expect(html).not.toContain("storybook - Storybook")
    expect(() => describeStorybook("<html></html>", base)).toThrow()
  })

  it("share the same large image, at an absolute address", () => {
    const files = buildSite({ base, guide })
    for (const html of [describeStorybook("<head><title>x</title></head><body></body>", base), files["componentes/index.html"]!, files["desenvolvimento/index.html"]!]) {
      expect(html).toContain(`<meta property="og:image" content="${base}og-image.png">`)
      expect(html).toContain('<meta name="twitter:card" content="summary_large_image">')
    }
  })

  it("name the product, not Storybook, in the catalogue's tab titles", () => {
    expect(productTitle("Introduction - Introduction ⋅ Storybook")).toBe("Introduction | @gemmasol/ui")
    expect(productTitle("Guides / Which component - Which component ⋅ Storybook")).toBe("Guides / Which component | @gemmasol/ui")
    expect(productTitle("Actions / Button - Docs ⋅ Storybook")).toBe("Actions / Button | @gemmasol/ui")
    expect(productTitle("Actions / Button - Primary ⋅ Storybook")).toBe("Actions / Button / Primary | @gemmasol/ui")
    expect(productTitle("Storybook")).toBe("@gemmasol/ui")
    expect(productTitle("Actions / Button | @gemmasol/ui")).toBe("Actions / Button | @gemmasol/ui")
  })
})
