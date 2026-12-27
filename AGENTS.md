# Working on @gemmasol/ui

The guide for agents and new contributors. Read it with [STATUS.md](STATUS.md) (where the work stands, what is open) before changing anything; [CONTRIBUTING](CONTRIBUTING.md) has the commands, the structure and the release steps; the [README](README.md) says what the project is and why. Finish every piece of work by updating `STATUS.md`.

## What this is

GEMMASOL's design system: React 19 components on Radix and Tailwind CSS 4, following IBM Carbon v11 (tokens only; no `@carbon/react`), with Storybook as the catalogue. Public at https://github.com/Gemmasol/gemmasol-ui under Apache 2.0; Storybook at https://gemmasol.github.io/gemmasol-ui/. The npm package stays `private: true` and is handed over as a file (`npm run export`).

The components came from the Medular monorepo (`@medular/ui/carbon`, sibling folder `gemmasol-pronmedcv-monorepo`). Medular's apps still import `@medular/ui`: a fix to a shared component may be needed in both.

## Languages

- Code, comments, guides, changelog and commit messages: English.
- Texts built into the components and the stories' content: European Portuguese ("Fechar", "Página seguinte").

## Rules the tests hold

`npm test` fails when one of these breaks:

- Every module in `src/components` and `src/templates` appears in a story (`src/stories.test.tsx`); every story renders with no serious axe problem.
- Every exported component has a row in [Which component](src/guides/components.mdx), with the module that exports it and a link to an existing Storybook page (`src/guides/components.test.ts`). Parts of a family (`DropdownMenuItem`) and the names kept for Medular (`Badge`, `Alert`) need no row; `Badge` and `Alert` must never be offered there.
- `CHANGELOG.md` has `## [Unreleased]` and the `package.json` version with its date.

## Conventions

- One file per component or family in `src/components`; website blocks in `src/templates`. Relative imports end in `.js` (the build is `tsc` with NodeNext). `"use client"` only when the file needs the browser.
- Reuse before adding: a template is built from components (`Tile`, `Button`, `StatTile`), not from new markup with the same look.
- Status is felt in proportion to how much it interrupts: only a modal (`status`) casts light, never for `info`; what stays on the page is flat (Introduction, _Rules_).
- Flat and square: no radius except avatars, radios, toggles and colour dots; shadows only on floating layers. Role tokens (`--gds-text-secondary`) before palette colours.
- A new component: its file, its stories (kinds and states), a test when it has behaviour (keyboard, submitted values), its row in Which component, its Portuguese use case in `scripts/site/content.mjs`, a line in the changelog.
- Version: the owner keeps the work inside 0.1.0 for now ("continuar en la 0.1.0"); new lines go into the `[0.1.0]` entry. Do not bump the version without the owner.

## Traps already met

- **Focus outline:** in Tailwind 4, `outline-none` sets `--tw-outline-style: none`, so a later `focus-visible:outline-2` draws nothing. Use `outline-2 outline-transparent focus-visible:outline-[…]`, or add `focus-visible:outline-solid`.
- **Storybook 11** reads the sidebar order from `storySorts` in `.storybook/main.ts`; `storySort` in `preview.tsx` is ignored.
- **MDX tables** need `remark-gfm` (set in `main.ts`); ordered lists need `.storybook/docs.css`. Links between pages are `?path=/docs/<id>--docs`.
- **jsdom:** Radix menus and selects need `scrollIntoView` and the pointer-capture methods stubbed (see `dropdown-menu.test.tsx`); jsdom has no `AnimationEvent`, so React listens to `webkitAnimationEnd`.
- **axe in jsdom does not see contrast.** Check colour, focus and layout in Chrome: serve `storybook-static` and drive it with `playwright-core` (`channel: "chrome"`), at 320, 390, 768, 1280 px. Open menus and modals before checking: what is closed is not checked.
- **`OtpField`** sits on Radix's `unstable_OneTimePasswordField`: a Radix update may need changes there.
- **`npm run export`** refuses to overwrite `release/gemmasol-ui-<version>.tgz`. Replacing it means deleting the old file, which needs the owner's yes (someone may already have it).

## Git and publishing

- Work on `develop`; `main` gets only what the owner decides to publish (a merge from `develop`). Commit only with the owner's yes; push only with it too. A push to `main` runs `.github/workflows/storybook.yml` (types, tests, Storybook build) and redeploys GitHub Pages.
- Commits use the global git config (the owner's GitHub account email), so they count as the owner's contributions. Do not set another email in this repository.
- The repository is public: no secrets, no personal data, nothing internal to the products' clients. The maintainer's contact is in `package.json`, the README and the introduction.
- Copy about why the system exists stays generic: European countries are mentioned without naming any; no project is named as an inspiration and no one's part in another project is mentioned.

## Checks before handing work over

`npm run typecheck`, `npm test`, `npm run build`, `npm run build:storybook`, and a look in Chrome at what changed.
