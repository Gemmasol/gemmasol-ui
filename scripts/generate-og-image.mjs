#!/usr/bin/env node
/**
 * Renders scripts/og-image/og-image.html to .storybook/brand/og-image.png (1200 × 630), the image
 * shown when the catalogue is shared. Run it after changing the page; commit the PNG.
 * Needs Chrome and playwright-core, which is not a dependency: `npm i --no-save playwright-core`.
 */
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
let chromium;
try {
  ({ chromium } = await import("playwright-core"));
} catch {
  console.error("playwright-core is missing: run `npm i --no-save playwright-core` and try again.");
  process.exit(1);
}
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`file://${root}scripts/og-image/og-image.html`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${root}.storybook/brand/og-image.png` });
await browser.close();
