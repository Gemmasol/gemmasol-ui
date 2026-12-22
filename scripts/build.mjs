#!/usr/bin/env node
/**
 * Builds `dist`: one ES module and its types per source file (tsc keeps each "use client"), and the
 * stylesheets beside them, where theme.css finds the components to scan.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
rmSync(`${root}dist`, { recursive: true, force: true });
execFileSync(process.execPath, [createRequire(import.meta.url).resolve("typescript/bin/tsc"), "-p", "tsconfig.build.json"], { cwd: root, stdio: "inherit" });
for (const file of ["styles.css", "theme.css", "tokens.css"]) copyFileSync(`${root}src/${file}`, `${root}dist/${file}`);
