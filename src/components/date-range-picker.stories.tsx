import type { Meta, StoryObj } from "@storybook/react-vite"

import { DateRangePicker } from "./date-range-picker.js"

const meta = {
  title: "Forms/Date range picker",
  component: DateRangePicker,
  args: { id: "periodo", label: "Período", startName: "inicio", endName: "fim" },
  decorators: [(Story) => <div className="max-w-4xl bg-[var(--gds-layer-01)] p-4"><Story /></div>],
} satisfies Meta<typeof DateRangePicker>
export default meta
type Story = StoryObj<typeof meta>

/** The field shows the interval; open it to type or choose both dates. */
export const Dates: Story = { args: { defaultStart: "2026-12-23", defaultEnd: "2026-12-27" } }

/** Each end includes a 24-hour time; the form sends two local datetime values. */
export const DatesAndTimes: Story = { args: { label: "Período da marcação", withTime: true, defaultStart: "2026-12-23T09:00", defaultEnd: "2026-12-23T10:30", required: true } }

export const EmptyRequired: Story = { args: { withTime: true, required: true } }

export const CustomJoiner: Story = { args: { defaultStart: "2026-12-23", defaultEnd: "2026-12-27", joiner: "a" } }

export const WithError: Story = { args: { withTime: true, defaultStart: "2026-12-23T10:00", defaultEnd: "2026-12-23T09:00" } }

export const Disabled: Story = { args: { defaultStart: "2026-12-23", defaultEnd: "2026-12-27", disabled: true } }
