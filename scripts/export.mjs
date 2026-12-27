#!/usr/bin/env node
/**
 * Exports the package as one file to hand over: `release/gemmasol-ui-<version>.tgz`, freshly built.
 * It never replaces a file: two different packages with one version break the install of an app that
 * already locked the first (npm's EINTEGRITY).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const { name, version } = JSON.parse(readFileSync(`${root}package.json`, "utf8"));
const file = `release/${name.replace("@", "").replace("/", "-")}-${version}.tgz`;

if (existsSync(root + file)) {
  console.error(`${file} already exists. If it was handed over, raise the version first (CONTRIBUTING.md, "Release a version"); if not, delete it and export again.`);
  process.exit(1);
}
mkdirSync(`${root}release`, { recursive: true });
execFileSync("npm", ["pack", "--silent", "--pack-destination", "release"], { cwd: root, stdio: "inherit", shell: process.platform === "win32" });
console.log(`\nExported ${root}${file}\nIn the app: npm install ./vendor/${file.replace("release/", "")}`);
