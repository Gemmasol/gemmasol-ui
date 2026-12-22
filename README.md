# @gemmasol/ui

The Gemmasol design system: React 19 components on Radix and Tailwind CSS 4, following IBM Carbon v11 (light theme, DM Sans). It does not depend on `@carbon/react`.

## Work on it

Node 22.22.2 or later (`.nvmrc`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Storybook at http://localhost:6006 |
| `npm test` | Component tests, and every story rendered and checked with axe |
| `npm run typecheck` | Types |
| `npm run build` | The package, in `dist` |
| `npm run build:storybook` | The static Storybook, in `storybook-static` |

## Use it

```css
/* The app's stylesheet. It includes Tailwind CSS: do not import it again. */
@import "@gemmasol/ui/styles.css";
```

```tsx
import "@fontsource-variable/dm-sans/wght.css"; // the app loads the font
import { Button } from "@gemmasol/ui/button";
```

The package is private and not in a registry yet: `npm pack` makes a file an app can install.

The guides are in Storybook, and in `src/guides`:

| Guide | What it answers |
| --- | --- |
| [Introduction](src/guides/introduction.mdx) | The rules, and which component to use |
| [Installation](src/guides/installation.mdx) | Styles, font, imports, Next.js |
| [Buttons](src/guides/buttons.mdx) | Kinds, inverse surfaces, `loading`, `selected` |
| [Forms](src/guides/forms.mdx) | Errors, and what each control sends |
| [Accessibility](src/guides/accessibility.mdx) | What the components do and what the app must do |
| [Migration](src/guides/migration.mdx) | From `@medular/ui` |

## Structure

| Path | What it holds |
| --- | --- |
| `src/components` | One file per component or family, with its stories and tests |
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

4. A line in [CHANGELOG.md](CHANGELOG.md), under _Unreleased_, in the same commit.

Use the role tokens (`--cds-*`), never a literal colour.

## Tokens

`src/tokens.css` is generated from Carbon's own packages by `scripts/generate-tokens.mjs`; its header explains how. Do not edit it by hand.

## Release a version

1. In [CHANGELOG.md](CHANGELOG.md), rename _Unreleased_ to the version and its date, and open an empty _Unreleased_.
2. `npm version <version> --no-git-tag-version`, with the same number.
3. `npm run typecheck`, `npm test` and `npm run build:storybook`.
4. Commit and tag `v<version>`.
