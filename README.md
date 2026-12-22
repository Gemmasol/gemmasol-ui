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
import { formatCve } from "@gemmasol/ui/lib/format";
```

Each component file is one entry: `@gemmasol/ui/<file>`. The app needs `react`, `react-dom` and `tailwindcss` 4.3 or later.

Links are plain `<a>` by default. `Pagination` and `MegaNavigation` take the framework's link as `link`; `Button`, `HeaderName` and `SideNavLink` take it with `asChild`. In Next.js, render `MegaNavigation` from a client component when you pass it `next/link`.

## Add a component

1. `src/components/<name>.tsx`, with relative imports ending in `.js`, and `"use client"` only if it needs the browser.
2. `src/components/<name>.stories.tsx`: its kinds and states. A test fails when a component has no story.
3. `src/components/<name>.test.tsx` when it has behaviour: keyboard, submitted values.

Use the role tokens (`--cds-*`), never a literal colour.

## Tokens

`src/tokens.css` is generated from Carbon's own packages by `scripts/generate-tokens.mjs`; its header explains how. Do not edit it by hand.
