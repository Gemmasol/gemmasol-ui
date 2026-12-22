# Changelog

Every change an app can notice is written here, newest first, in the same commit as the change. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/). Before 1.0.0, a minor version may break; breaking changes are marked **Breaking**.

## [Unreleased]

### Added

- Storybook guides: installation, buttons, forms, accessibility and migration from `@medular/ui`. This changelog, also shown in Storybook.

## [0.1.0] - 2026-12-21

First version, extracted from the Carbon components of the Medular monorepo (`@medular/ui/carbon`). Not published to a registry. The differences below are against that source.

### Added

- `Button`: the kinds `soft`, `inverse`, `inverse-tertiary` and `inverse-ghost`; the states `loading` (with `loadingText`) and `selected`; the size `xl` (64 px, modal footers).
- `IconButton`: an icon-only button with a required `label`, which is also its tooltip.
- `MegaNavigation`: the `link` prop, for the framework's link.
- Storybook, with stories for every component and the tokens. The test suite renders each story and checks it with axe.

### Changed

- One stylesheet, `@gemmasol/ui/styles.css`, replaces `styles.css` and `carbon.css`.
- The side navigation keeps its state under `gemmasol.sideNav` (it was `medular.sideNav`).
- `Modal` uses `size="xl"` for its footer buttons. They look the same.

### Fixed

- Text contrast below 4.5:1 in `StatTile` (good change), the second line of `ComboBox` and `MultiSelect` options, and the featured link of `MegaNavigation`.

### Removed

- The dependency on `next`: `MegaNavigation` renders a plain `<a>` unless it receives `link`.
- What belongs to Medular or came before Carbon: `procedure-colour`, `brand.css` and the first shadcn components (`components/button`, `components/input` and others).
- The `dark` theme variables, the `--chart-*` variables and the utilities of `shadcn/tailwind.css`, except the `data-open` and `data-closed` variants.

### Known issues

- With a `Select` open, axe reports `aria-hidden-focus` on the page behind it.
- `Select` has no grey field background, unlike the other fields.
