#!/usr/bin/env node
/** Adds the static pages to the built Storybook. */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { base, read, siteFiles } from "./site/files.mjs";
import { describeStorybook } from "./site/pages.mjs";

const out = fileURLToPath(new URL("../storybook-static/", import.meta.url));

const files = { ...siteFiles(), "index.html": describeStorybook(read("storybook-static/index.html"), base()) };
for (const [file, content] of Object.entries(files)) {
  mkdirSync(dirname(`${out}${file}`), { recursive: true });
  writeFileSync(`${out}${file}`, content);
}
