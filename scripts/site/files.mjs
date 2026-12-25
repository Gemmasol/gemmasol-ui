/** The static pages read from this repository, for the build and for Storybook's dev server. */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { buildSite } from "./pages.mjs";

const root = fileURLToPath(new URL("../..", import.meta.url));
export const read = (file) => readFileSync(`${root}${file}`, "utf8");
/** The public address: `homepage` in package.json. */
export const base = () => JSON.parse(read("package.json")).homepage;

export const siteFiles = () => ({
  ...buildSite({ base: base(), guide: read("src/guides/components.mdx") }),
  "site.css": `${read("src/tokens.css")}\n${read("scripts/site/site.css")}`,
});
