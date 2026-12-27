# @gemmasol/ui

GEMMASOL's design system: accessible React components, guides and rules for building websites and applications, in European Portuguese.

**[Catalogue](https://gemmasol.github.io/gemmasol-ui/)** · **[Components by use case](https://gemmasol.github.io/gemmasol-ui/componentes/)** · **[Development and maintenance](https://gemmasol.github.io/gemmasol-ui/desenvolvimento/)** · **[Contact](#contact)**

## What it is

`@gemmasol/ui` is the set of components, visual rules and guides that GEMMASOL's products share. It follows IBM Carbon v11, a design system made for enterprise software, and implements it (light theme, DM Sans) from scratch on React 19, Radix and Tailwind CSS 4, without depending on `@carbon/react`.

It covers what a digital service needs: forms that work with Server Actions, tables and charts, navigation, notifications and modals, and blocks to build public websites. Built-in texts are in European Portuguese, dates are `dd/mm/aaaa` and amounts are in escudos.

## Why it exists

**A shared base for digital services in Cabo Verde.** Today each website and application in Cabo Verde, public or private, designs its own buttons, forms and error messages. People learn every service again, accessibility depends on each team, and each project pays again for work that has already been done. Where countries have solved this, their digital services share one design system, and whoever has used one service recognises the next. `@gemmasol/ui` is a step towards that base: components that are already accessible and tested, in European Portuguese, with local formats built in (escudos, `dd/mm/aaaa`). It starts with GEMMASOL's products and is public under Apache 2.0 so that other teams can adopt it and improve it.

**A common language for people and AI models.** More and more interface code is drafted with AI assistants. Without a shared reference, each one invents its own layout, spacing, colour and wording, and screens drift apart. `@gemmasol/ui` gives assistants, and the people who review their work, one vocabulary: a closed set of components with a defined purpose each, role tokens instead of free colours, and written rules for structure, status and copy. An assistant that follows it composes screens from known parts instead of writing new markup, and its output can be checked against the same rules.

That vocabulary is written to be read by machines as well as people. The [Which component](https://gemmasol.github.io/gemmasol-ui/?path=/docs/guides-which-component--docs) guide maps each need to its component and module, [`llms.txt`](https://gemmasol.github.io/gemmasol-ui/llms.txt) publishes it for AI agents, and [AGENTS.md](AGENTS.md) sets the conventions for agents working in this repository. Tests keep the index complete, so it never offers a component that does not exist or leaves one out.

**Accessibility from the start.** Keyboard use, screen readers and contrast are part of each component (WCAG 2.1 AA), and every example in the catalogue is checked automatically.

## Principles

- **Serious and calm.** Flat, square surfaces; shadows only on floating layers.
- **Colour is information.** Role tokens, never a free colour, and never colour alone.
- **Feeling in proportion.** Only what interrupts the person, a modal with a status, is felt; what stays on the page stays flat.
- **One primary action per area.**
- **Forms submit natively.** Every control with a `name` sends its value with the form, so it works with Server Actions.

The full rules are in the [Introduction](https://gemmasol.github.io/gemmasol-ui/?path=/docs/introduction--docs).

## Where it is used

| Product | What it is |
| --- | --- |
| [medular.cv](https://medular.cv) | The public site of Medular |
| [app.medular.cv](https://app.medular.cv) | Medular, the electronic health record for private practices, clinics and laboratories in Cabo Verde |
| [redemedular.cv](https://redemedular.cv) | Each health centre's public page, with online booking |

## Getting started

The package is private and not in a registry yet, so it is handed over as a file: in this repository, `npm run export` makes `release/gemmasol-ui-<version>.tgz` (see [CONTRIBUTING](CONTRIBUTING.md#set-up)). In the app, copy it to `vendor/`, commit it, and install it:

```sh
npm install ./vendor/gemmasol-ui-<version>.tgz
```

```css
/* The app's stylesheet. It includes Tailwind CSS: do not import it again. */
@import "@gemmasol/ui/styles.css";
```

```tsx
import "@fontsource-variable/dm-sans/wght.css"; // the app loads the font
import { Button } from "@gemmasol/ui/button";
```

To update, do the same with the new version and delete the old file.

## Documentation

| Guide | What it answers |
| --- | --- |
| [Introduction](https://gemmasol.github.io/gemmasol-ui/?path=/docs/introduction--docs) | What the system is, why it exists, its rules |
| [Installation](https://gemmasol.github.io/gemmasol-ui/?path=/docs/guides-installation--docs) | Styles, font, imports, Next.js |
| [Which component](https://gemmasol.github.io/gemmasol-ui/?path=/docs/guides-which-component--docs) | From a need to the component, its module and its page |
| [Buttons](https://gemmasol.github.io/gemmasol-ui/?path=/docs/guides-buttons--docs) | Kinds, inverse surfaces, `loading`, `selected` |
| [Forms](https://gemmasol.github.io/gemmasol-ui/?path=/docs/guides-forms--docs) | Errors, and what each control sends |
| [Websites](https://gemmasol.github.io/gemmasol-ui/?path=/docs/guides-websites--docs) | The templates, and how to put a page together |
| [Accessibility](https://gemmasol.github.io/gemmasol-ui/?path=/docs/guides-accessibility--docs) | What the components do and what the app must do |
| [Migrating from Medular](https://gemmasol.github.io/gemmasol-ui/?path=/docs/guides-migrating-from-medular--docs) | From `@medular/ui` |
| [Changelog](CHANGELOG.md) | What changed in each version |

## Development and maintenance

GEMMASOL develops, integrates and maintains software for businesses, and builds on this system. To build a product with it or to have one maintained: [Development and maintenance](https://gemmasol.github.io/gemmasol-ui/desenvolvimento/), or write to [contact@gemmasol.cv](mailto:contact@gemmasol.cv).

## Contributing

Commands, structure, adding a component and releasing a version: [CONTRIBUTING.md](CONTRIBUTING.md). Rules and conventions, for people and agents: [AGENTS.md](AGENTS.md).

## License

[Apache 2.0](LICENSE), © GEMMASOL. The Carbon tokens and the parts that come from shadcn/ui keep their own licences, and the GEMMASOL logo and icon are not covered: see [NOTICE](NOTICE).

## Contact

Questions, problems and proposals: [contact@gemmasol.cv](mailto:contact@gemmasol.cv). GEMMASOL, [gemmasol.cv](https://gemmasol.cv).

Maintainer: Maxwell, [hello@maxwellsr.com](mailto:hello@maxwellsr.com), [maxwellsr.com](https://maxwellsr.com).
