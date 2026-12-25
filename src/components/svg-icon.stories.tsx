import type { Meta, StoryObj } from "@storybook/react-vite"

import { SvgIcon, type SvgIconName } from "./svg-icon.js"

const meta = {
  title: "Foundations/SVG icons",
  component: SvgIcon,
  args: { name: "calendar", size: 32 },
  decorators: [(Story) => <div className="bg-[var(--gds-layer-01)] p-6 text-[var(--gds-icon-primary)]"><Story /></div>],
} satisfies Meta<typeof SvgIcon>
export default meta
type Story = StoryObj<typeof meta>

const icons: { normal: SvgIconName; duotone: SvgIconName }[] = [
  { normal: "calendar", duotone: "calendar-duotone" },
  { normal: "document", duotone: "document-duotone" },
  { normal: "credit-card", duotone: "credit-card-duotone" },
  { normal: "shield", duotone: "shield-duotone" },
]

export const AllIcons: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap gap-8">
      {icons.map(({ normal, duotone }) => (
        <div key={normal} className="flex gap-3">
          {([normal, duotone] as const).map((name) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <SvgIcon name={name} size={40} />
              <span className="whitespace-nowrap font-mono text-xs text-[var(--gds-text-secondary)]">{name}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const CustomTones: Story = {
  args: { name: "credit-card-duotone", size: 48, primaryTone: "var(--gds-icon-primary)", secondaryTone: "var(--gds-support-success)", label: "Cartão de crédito" },
}

export const Decorative: Story = { args: { name: "document" } }
