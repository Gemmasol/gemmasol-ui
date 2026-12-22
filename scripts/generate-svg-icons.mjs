#!/usr/bin/env node
/** Generate portable React modules and lazy loaders from the local SVG icon folder. */
import { transform } from "@svgr/core"
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"

const sourceDir = fileURLToPath(new URL("../src/icons/svg/", import.meta.url))
const outputDir = fileURLToPath(new URL("../src/icons/generated/", import.meta.url))
const files = (await readdir(sourceDir)).filter((file) => file.endsWith(".svg")).sort()
if (!files.length) throw new Error("src/icons/svg needs at least one SVG icon")

const entries = []
for (const file of files) {
  const name = file.slice(0, -4)
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) throw new Error(`Invalid SVG icon name: ${file}`)
  const source = await readFile(`${sourceDir}/${file}`, "utf8")
  if (!/^\s*<svg\b/.test(source)) throw new Error(`SVG icon must start with <svg>: ${file}`)
  const componentName = `Svg${name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")}`
  const code = await transform(source, { plugins: ["@svgr/plugin-jsx"], typescript: true, jsxRuntime: "automatic", dimensions: false, expandProps: "end", runtimeConfig: false }, { componentName })
  entries.push({ name, code, hasSecondaryTone: /data-tone=["']secondary["']/.test(source) })
}

await rm(outputDir, { recursive: true, force: true })
await mkdir(outputDir, { recursive: true })
for (const { name, code } of entries) {
  await writeFile(`${outputDir}/${name}.tsx`, `// Generated from src/icons/svg/${name}.svg. Edit the SVG instead.\n${code}\n`)
}

const loaders = entries.map(({ name }) => `  ${JSON.stringify(name)}: () => import("./${name}.js"),`).join("\n")
const tones = entries.map(({ name, hasSecondaryTone }) => `  ${JSON.stringify(name)}: ${hasSecondaryTone},`).join("\n")
await writeFile(`${outputDir}/registry.ts`, `// Generated from src/icons/svg. Edit the SVG files instead.\nexport const svgIconLoaders = {\n${loaders}\n} as const\n\nexport const svgIconTones = {\n${tones}\n} as const\n\nexport type SvgIconName = keyof typeof svgIconLoaders\n`)
