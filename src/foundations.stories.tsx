import type { Meta, StoryObj } from "@storybook/react-vite";

import tokens from "./tokens.css?raw";

/** Read from tokens.css, so this page cannot drift from it. */
const all = [...tokens.matchAll(/--gds-([\w-]+): ([^;]+);/g)].map(([, name = "", value = ""]) => ({ name, value }));
const palette = all.filter(({ name }) => /^color-.+-\d+$/.test(name));
const families = [...new Set(palette.map(({ name }) => name.replace(/^color-(.+)-\d+$/, "$1")))].filter((family) => !family.endsWith("-hover"));
const roles = ["background", "layer-01", "layer-02", "layer-accent-01", "field-01", "border-subtle-01", "border-strong-01", "text-primary", "text-secondary", "text-helper", "text-error", "link-primary", "interactive", "focus", "support-error", "support-warning", "support-success", "support-info"];
const typeStyles = all.filter(({ name }) => name.endsWith("-font-size")).map(({ name, value }) => ({ style: name.replace(/-font-size$/, ""), value }));
const spacing = all.filter(({ name }) => /^spacing-\d+$/.test(name));

const meta = { parameters: { controls: { disable: true } }, title: "Foundations/Tokens" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** Use a role, not a palette colour, whenever one fits. */
export const ColourRoles: Story = {
  render: () => (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {roles.map((role) => (
        <li key={role} className="flex items-center gap-3">
          <span className="size-10 shrink-0 border border-[var(--gds-border-strong-01)]" style={{ background: `var(--gds-${role})` }} />
          <span><span className="block font-mono text-xs">--gds-{role}</span><span className="text-xs text-[var(--gds-text-secondary)]">{all.find(({ name }) => name === role)?.value}</span></span>
        </li>
      ))}
    </ul>
  ),
};

export const Palette: Story = {
  render: () => (
    <div className="grid gap-3">
      {families.map((family) => (
        <div key={family} className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-3">
          <span className="text-sm">{family}</span>
          <span className="flex">
            {palette.filter(({ name }) => name.replace(/-\d+$/, "") === `color-${family}`).map(({ name, value }) => <span key={name} title={`--gds-${name}: ${value}`} className="h-10 flex-1" style={{ background: value }} />)}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <dl className="grid gap-4">
      {typeStyles.map(({ style, value }) => (
        <div key={style}>
          <dt className="font-mono text-xs text-[var(--gds-text-secondary)]">{style} · {value}</dt>
          <dd style={{ fontSize: `var(--gds-${style}-font-size)`, fontWeight: `var(--gds-${style}-font-weight)`, lineHeight: `var(--gds-${style}-line-height)` }}>Gemmasol desenha com clareza</dd>
        </div>
      ))}
    </dl>
  ),
};

export const Spacing: Story = {
  render: () => (
    <ul className="grid gap-2">
      {spacing.map(({ name, value }) => <li key={name} className="flex items-center gap-3"><span className="w-40 font-mono text-xs">{name} · {value}</span><span className="h-4 bg-[var(--gds-interactive)]" style={{ width: value }} /></li>)}
    </ul>
  ),
};
