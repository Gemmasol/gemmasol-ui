# @gemmasol/ui

The design system of [GEMMASOL](https://gemmasol.cv), used by Medular ([medular.cv](https://medular.cv), [app.medular.cv](https://app.medular.cv), [redemedular.cv](https://redemedular.cv)): React 19 components on Radix and Tailwind CSS 4, following IBM Carbon v11 (light theme, DM Sans). It does not depend on `@carbon/react`. Why it exists, and its rules: the Introduction in Storybook.

Storybook: **https://gemmasol.github.io/gemmasol-ui/**, published from `main` by [.github/workflows/storybook.yml](.github/workflows/storybook.yml) once the types and tests pass.

## Work on it

Before changing anything, read [AGENTS.md](AGENTS.md) (rules, conventions, traps) and [STATUS.md](STATUS.md) (where the work stands).

Node 22.22.2 or later (`.nvmrc`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Storybook at http://localhost:6006 |
| `npm test` | Component tests, and every story rendered and checked with axe |
| `npm run typecheck` | Types |
| `npm run build` | The package, in `dist` |
| `npm run export` | The package as one file to hand over, in `release` |
| `npm run build:storybook` | The static Storybook and the public pages ([scripts/site](scripts/site)), in `storybook-static` |

## Use it

```css
/* The app's stylesheet. It includes Tailwind CSS: do not import it again. */
@import "@gemmasol/ui/styles.css";
```

```tsx
import "@fontsource-variable/dm-sans/wght.css"; // the app loads the font
import { Button } from "@gemmasol/ui/button";
```

The package is private and not in a registry yet, so it is handed over as a file:

1. Here, `npm run export` makes `release/gemmasol-ui-<version>.tgz`.
2. In the app, copy it to `vendor/`, commit it, and run `npm install ./vendor/gemmasol-ui-<version>.tgz`.

To update, do the same with the new version and delete the old file.

The guides are in Storybook, and in `src/guides`:

| Guide | What it answers |
| --- | --- |
| [Introduction](src/guides/introduction.mdx) | GEMMASOL, the products that use it, why it exists, what it brings, the rules |
| [Which component](src/guides/components.mdx) | From a need to the component, its module and its page |
| [Installation](src/guides/installation.mdx) | Styles, font, imports, Next.js |
| [Buttons](src/guides/buttons.mdx) | Kinds, inverse surfaces, `loading`, `selected` |
| [Forms](src/guides/forms.mdx) | Errors, and what each control sends |
| [Websites](src/guides/websites.mdx) | The templates, and how to put a page together |
| [Accessibility](src/guides/accessibility.mdx) | What the components do and what the app must do |
| [Migration](src/guides/migration.mdx) | From `@medular/ui` |

## Structure

| Path | What it holds |
| --- | --- |
| `src/components` | One file per component or family, with its stories and tests |
| `src/templates` | Website blocks (hero, cards, pricing, footer) made of those components |
| `src/lib` | Formats and shared values, without React |
| `src/guides` | The Storybook guides |
| `src/testing` | The axe helper for tests; not in the package |
| `src/tokens.css` | Carbon's values, generated |
| `src/theme.css` | Those values on Tailwind's utilities |
| `src/styles.css` | The one stylesheet apps import |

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

## License

[Apache 2.0](LICENSE), © GEMMASOL. The Carbon tokens and the parts that come from shadcn/ui keep their own licences: see [NOTICE](NOTICE).

## Contact

Questions, problems and proposals: [contact@gemmasol.cv](mailto:contact@gemmasol.cv). GEMMASOL, [gemmasol.cv](https://gemmasol.cv).

Maintainer: Maxwell, [hello@maxwellsr.com](mailto:hello@maxwellsr.com), [maxwellsr.com](https://maxwellsr.com).
