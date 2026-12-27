# Contributing to @gemmasol/ui

How to work on the design system: commands, structure, adding a component, tokens and releases. What the project is and why it exists: the [README](README.md).

Before changing anything, read [AGENTS.md](AGENTS.md) (rules, conventions, traps) and [STATUS.md](STATUS.md) (where the work stands). Questions and proposals: [contact@gemmasol.cv](mailto:contact@gemmasol.cv).

## Set up

Node 22.22.2 or later (`.nvmrc`), then `npm install`.

| Command | What it does |
| --- | --- |
| `npm run dev` | The catalogue (Storybook) and the public pages at http://localhost:6006 |
| `npm test` | Component tests, and every story rendered and checked with axe |
| `npm run typecheck` | Types |
| `npm run build` | The package, in `dist` |
| `npm run export` | The package as one file to hand over, in `release` |
| `npm run build:storybook` | The static catalogue and the public pages ([scripts/site](scripts/site)), in `storybook-static` |
| `node scripts/generate-og-image.mjs` | The image for sharing, from [scripts/og-image](scripts/og-image); needs `npm i --no-save playwright-core` and Chrome |

The catalogue is published from `main` by [.github/workflows/storybook.yml](.github/workflows/storybook.yml) once the types and tests pass. Work happens on `develop`.

## Structure

| Path | What it holds |
| --- | --- |
| `src/components` | One file per component or family, with its stories and tests |
| `src/templates` | Website blocks (hero, cards, pricing, footer) made of those components |
| `src/lib` | Formats and shared values, without React |
| `src/guides` | The guides shown in the catalogue |
| `src/testing` | The axe helper for tests; not in the package |
| `src/tokens.css` | Carbon's values, generated |
| `src/theme.css` | Those values on Tailwind's utilities |
| `src/styles.css` | The one stylesheet apps import |
| `scripts/site` | The public pages, `sitemap.xml` and `llms.txt`, written from the Which component guide |

## Add a component

1. `src/components/<name>.tsx`, with relative imports ending in `.js`, and `"use client"` only if it needs the browser.
2. `src/components/<name>.stories.tsx`: its kinds and states. A test fails when a component has no story.
3. `src/components/<name>.test.tsx` when it has behaviour: keyboard, submitted values.
4. A row in [Which component](src/guides/components.mdx): the need, the component and its module. A test fails otherwise. Its use case in Portuguese goes in [scripts/site/content.mjs](scripts/site/content.mjs), for the public pages.
5. A line in [CHANGELOG.md](CHANGELOG.md), under _Unreleased_, in the same commit.

Use the role tokens (`--gds-*`), never a literal colour.

## Tokens

`src/tokens.css` is generated from Carbon's own packages by `scripts/generate-tokens.mjs`; its header explains how. Do not edit it by hand.

## Release a version

1. In [CHANGELOG.md](CHANGELOG.md), rename _Unreleased_ to the version and its date, and open an empty _Unreleased_.
2. `npm version <version> --no-git-tag-version`, with the same number.
3. `npm run typecheck`, `npm test` and `npm run build:storybook`.
4. Commit and tag `v<version>`.
5. `npm run export`. It refuses to replace a version already exported.
