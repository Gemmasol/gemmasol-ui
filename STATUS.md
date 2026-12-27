# Status

Where `@gemmasol/ui` stands. Newest first in each section. Rules for working here: [AGENTS.md](AGENTS.md).

## Now

- **Version 0.1.0**, not tagged. Everything so far is in the `[0.1.0]` entry of the changelog, as the owner asked. `release/gemmasol-ui-0.1.0.tgz` (local, ignored by git) was exported again on 2026-12-22 after the `--gds-` rename and `Button` `icon`; the earlier file with the same version had `--cds-*`.
- **Public:** https://github.com/Gemmasol/gemmasol-ui (Apache 2.0), Storybook at https://gemmasol.github.io/gemmasol-ui/, redeployed on every push to `main`.
- **Direction (owner, 2026-12-25):** the system should be emotional, in proportion: only a modal's `status` (`success`, `warning`, `danger`) lights the backdrop; `info` has no light (a blue glow reads as Carbon's AI); notifications and toasts stay flat. Rule in the Introduction. Published on `main` (2026-12-25).
- `Modal` takes a third button, and tall modals keep title, footer and × in place (2026-12-25); published on `main` (2026-12-25).
- `LinkList` template for directories of services, and no Controls panel on stories with fixed content (2026-12-25); published on `main` (2026-12-25).

- **Public pages (2026-12-25):** `build:storybook` also writes `componentes/`, `desenvolvimento/` (both in Portuguese, with GEMMASOL's and the maintainer's contacts), `sitemap.xml` and `llms.txt`, and describes Storybook's page (`scripts/site`). Published on `main` (2026-12-25). Next (owner): send the sitemap in Google Search Console (owner). Open: the domain `ui.gemmasol.cv` (then change `homepage` in `package.json`). The clinics address is `redemedular.cv`; `medularclinicas.cv` no longer exists (owner, 2026-12-25). `npm run dev` serves the public pages too.

- The catalogue names the product instead of Storybook: tab titles (`Actions / Button | @gemmasol/ui`, `.storybook/title.ts`, rewritten in `manager.ts` because Storybook hard-codes "⋅ Storybook") and the sidebar brand; the public pages say "Catálogo" (2026-12-25). Published on `main`. GEMMASOL's icon is the favicon (2026-12-27, `.storybook/brand/favicon.svg`, the same file as gemmasol.cv's; published on `main`).

- `WeekDayPicker` (2026-12-27): one week in view to choose a day (an appointment's day), from the owner's sketch; Monday first, Portuguese names, limits and unavailable days, keyboard across weeks, `YYYY-MM-DD` in the form. Checked in Chrome at 320–1280 px. Published on `main`. One day only; choosing several (recurring weekdays) is not built.

- Sharing image (2026-12-27): `.storybook/brand/og-image.png`, 1200 × 630, from `scripts/og-image/og-image.html` (brand purple, inverted logo, one green accent, DM Sans); `og:image` and `twitter:card` on the catalogue and the public pages. Published on `main`.

- README restructured for visitors (2026-12-27): what it is, why it exists (a shared base for digital services in Cabo Verde, also in the Introduction; a common language for people and AI models), principles, where it is used, getting started, guides, development and maintenance, contact. Commands, structure, components and releases moved to `CONTRIBUTING.md`. Published on `main`.

## Open decisions (the owner's)

| Decision | State |
| --- | --- |
| Move Medular's apps to `@gemmasol/ui` | Proposed (start with clinicas-medular, app by app); not approved |
| Publish the npm package (registry) | Not chosen; the package is `private: true` and handed over as a file |

## Known issues

- With a `Select` or a menu open, axe reports `aria-hidden-focus` on the page behind (Radix hides the page while focus stays in the menu).
- `Select` has no grey field background, unlike the other fields.
- `Popover` still has its earlier shadcn look (rounded).
- `OtpField` depends on a Radix part marked unstable.
- The same missing focus outline fixed here on 2026-12-22 is still in the Medular monorepo: `packages/ui/src/carbon/choice.tsx` and `apps/app-medular/components/agenda/grid-surface.tsx`.

## Done

### 2026-12-22

- `SvgIcon`: local SVG folder, generated lazy registry, and four icon pairs (calendar, document, credit card, shield), each with a normal and a two-tone SVG; secondary-tone metadata identifies the four two-tone variants. The Storybook gallery labels every variant with its exact filename stem.
- `DateRangePicker`: one interval field with a calendar icon and endpoint selectors in a dropdown, optional local 24-hour times, a configurable joiner, and separate form values, with stories, behavior tests, and guide entries.
- `TimeInput`: opening the time list now scrolls to the current choice after the list mounts.
- `SplitImageCard` and `SplitImageCardSkeleton`: a promotional card with equal text and image halves and a matching loading state. **Which component** now lists them and every other website template, with a test that covers template exports too.
- Storybook's own interface and docs pages in DM Sans (`.storybook/theme.ts`, `manager.ts`, `manager-head.html`; the font files served through `staticDirs`).
- `Button` `icon` (after the text, as in Carbon) and the _Sign in_ stories (Forms/Sign in). Some stories (Tile, Table, Page) still put an icon before the text as a child of `Button`; not changed yet.
- Decision (owner): work happens on `develop`; `main` is what is published.
- Tokens renamed from `--cds-*` to `--gds-*` (names after the prefix unchanged; generator, NOTICE and `tokens.css` header say so, as Apache 2.0 asks of modified files). Migration guide and changelog updated. `release/gemmasol-ui-0.1.0.tgz` predates it and still has `--cds-*`.
- Decision (owner): `Toggle` stays rounded, as in Carbon; only avatars, radios, toggles and colour dots are round.
- Introduction: GEMMASOL (gemmasol.cv), the products (medular.cv, app.medular.cv, medularclinicas.cv), why the system exists (a shared, accessible design for digital services, which Cabo Verde does not have), what it brings, the rules, contact and maintainer.
- Storybook on GitHub Pages through a workflow; the repository made public under Apache 2.0, with the owner's GitHub account as author of every commit.
- `SiteBar` and `SiteBarAction`: a tab per site of the organisation above the header, the current site's options on the right; on phones the tabs scroll to the current one.
- Guide **Which component**: one row per component with its module and page, kept complete by a test. `Badge` and `Alert` moved to the migration guide as names kept for Medular.
- Storybook sidebar order fixed (`storySorts` in `main.ts`).
- `OverflowMenu`, `DropdownMenu` and its parts (items are `ListTile` rows with icon, description, `href`, `danger`), `ListTile`, `OtpField`.
- Keyboard focus outline restored on `Checkbox`, `RadioGroup`, `RadioTileGroup`, `CardRow` and the `HeroSlider` track.
- Hero: the backdrop always fills the width; `HeroSlider` with a progress line per slide, its title, click to go to it, pause on hover and focus, only the lines below `md`.
- `MediaText`: with the image on the left, it is above the text on phones.

### 2026-12-21

- Templates for websites in `@gemmasol/ui/templates/*`, built from the existing components, and three whole pages in Storybook.
- `npm run export`.
- Guides (installation, buttons, forms, websites, accessibility, migration) and the changelog in Storybook.
- Buttons: kinds `soft`, `inverse`, `inverse-tertiary`, `inverse-ghost`; `loading`, `selected`, size `xl`; `IconButton`.
- The package extracted from the Medular monorepo with Storybook, contrast fixes and its tests.
