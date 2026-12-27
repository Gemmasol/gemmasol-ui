# Changelog

Every change an app can notice is written here, newest first, in the same commit as the change. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/). Before 1.0.0, a minor version may break; breaking changes are marked **Breaking**.

## [Unreleased]

## [0.1.0] - 2026-12-21

First version, extracted from the Carbon components of the Medular monorepo (`@medular/ui/carbon`). Not published to a registry. The differences below are against that source.

### Added

- `Modal` and `DialogContent`: `status` (`neutral`, `info`, `success`, `warning`, `danger`). Any status but `neutral` draws a rule and an icon on the panel and is read before the title; `success`, `warning` and `danger` also light the backdrop from the top. Colours in `--gds-status-*`.
- `Modal`: `tertiaryText` and `onTertiary`, a third action. A modal taller than the screen keeps its title, footer and close button in place while the content scrolls.
- `LinkList` (`templates/link-list`): a directory of destinations, one per row, with a title link, a description and a chevron; in Storybook under _Templates_.
- Storybook: stories that draw their own content (galleries, whole pages) no longer show the Controls panel, which was empty or did nothing there.
- Toasts slide in (not under reduced motion); the success icon of notifications and toasts is one shade darker, for contrast.
- `Button`: the kinds `soft`, `inverse`, `inverse-tertiary` and `inverse-ghost`; the states `loading` (with `loadingText`) and `selected`; the size `xl` (64 px, modal footers).
- `Button`: `icon`, an icon after the text, as in Carbon; the text goes to the left edge and the spinner takes the icon's place while `loading`. It also works with `asChild`.
- Storybook: _Sign in_, a sign-in form in one and two steps, with the submit button filling the width.
- `IconButton`: an icon-only button with a required `label`, which is also its tooltip.
- `SvgIcon`: four local icon designs in normal and two-tone versions (eight SVGs), loaded by name on demand with configurable tones.
- `OverflowMenu`, for the actions of a record behind a "⋮" button, and the parts it is made of (`DropdownMenu`, `DropdownMenuItem` and others). Items take an icon, a description, `href` and `danger`.
- `ListTile`: one row of a list or a menu (icon, title, description, what goes after); `danger` turns it red.
- `SiteBar`: a bar above a site's header with a tab per site of the organisation and the current site's options (`SiteBarAction`).
- `SplitImageCard` and `SplitImageCardSkeleton`: a responsive promotional card with text and an image in equal halves, and its loading state.
- `OtpField`: a one-time code, one box per character, with paste and the phone's SMS autofill.
- `WeekDayPicker`: one week in view to choose a day (an appointment's day): month heading, arrows to the weeks around it, arrow keys from day to day and week to week, limits and unavailable days, Monday or Sunday first; sends `YYYY-MM-DD`.
- `DateRangePicker`: one field showing the interval with a configurable joiner, a dropdown for linked start and end dates and optional 24-hour times, interval validation, and separate local form values.
- `MegaNavigation`: the `link` prop, for the framework's link.
- Public site: static pages in Portuguese for the components by use case and for development and maintenance, `sitemap.xml`, `llms.txt`, and a title and description for Storybook. The catalogue names the product (`@gemmasol/ui`) in its tab titles and sidebar instead of Storybook, and has GEMMASOL's icon as its favicon and an image for sharing (`og:image`, made from `scripts/og-image`).
- Storybook, with stories for every component and the tokens. The test suite renders each story and checks it with axe.
- Templates for websites, in `@gemmasol/ui/templates/*`: `Section`, `Hero`, `HeroSlider`, cards (feature, media, person, testimonial, pricing), `BentoGrid`, `CardRow`, `MediaText`, `CheckList`, `Faq`, `LogoCloud`, `NewsletterForm`, `ContactDetails`, `Breadcrumbs` and `SiteFooter`. Storybook shows three whole pages made of them.
- `npm run export`: the package as one file, to hand over by hand.
- Licence: Apache 2.0.
- Storybook guides: installation, which component to use (with a test that keeps it complete), buttons, forms, accessibility and migration from `@medular/ui`. This changelog, also shown in Storybook.

### Changed

- **Breaking** for code moving from `@medular/ui`: the tokens are `--gds-*` (they were `--cds-*`). The names after the prefix are Carbon's and unchanged.
- One stylesheet, `@gemmasol/ui/styles.css`, replaces `styles.css` and `carbon.css`.
- The side navigation keeps its state under `gemmasol.sideNav` (it was `medular.sideNav`).
- `Modal` uses `size="xl"` for its footer buttons. They look the same.

### Fixed

- Text contrast below 4.5:1 in `StatTile` (good change), the second line of `ComboBox` and `MultiSelect` options, and the featured link of `MegaNavigation`.
- `GradientTile`: its description is white; the light blue it had was below 4.5:1 on the blue.
- No focus outline with the keyboard on `Checkbox`, `RadioGroup`, `RadioTileGroup`, the `CardRow` row and the `HeroSlider` track: `outline-none` cancelled it.
- `TimeInput`: the choices now scroll to the current time when opened.

### Removed

- The dependency on `next`: `MegaNavigation` renders a plain `<a>` unless it receives `link`.
- What belongs to Medular or came before Carbon: `procedure-colour`, `brand.css` and the first shadcn components (`components/button`, `components/input` and others).
- The `dark` theme variables, the `--chart-*` variables and the utilities of `shadcn/tailwind.css`, except the `data-open` and `data-closed` variants.

### Known issues

- With a `Select` or a menu open, axe reports `aria-hidden-focus` on the page behind it.
- `Select` has no grey field background, unlike the other fields.
- `OtpField` is built on a Radix part still marked unstable: a Radix update may need changes in it.
