import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "./button.js"
import { WeekDayPicker } from "./week-day-picker.js"

const meta = {
  title: "Forms/Week day picker",
  component: WeekDayPicker,
  // A fixed today, so the week shown does not depend on the day the page is opened.
  args: { id: "dia", label: "Dia da consulta", name: "dia", today: "2026-12-23" },
  decorators: [(Story) => <div className="max-w-md bg-[var(--gds-layer-01)] p-4"><Story /></div>],
} satisfies Meta<typeof WeekDayPicker>
export default meta
type Story = StoryObj<typeof meta>

/** Today is underlined; the arrows move a week, the arrow keys a day. */
export const Default: Story = {}

export const Selected: Story = { args: { defaultValue: "2026-12-24" } }

/** Booking: from today to the end of January, closed at weekends and fully booked on Christmas Day. */
export const Availability: Story = {
  args: {
    min: "2026-12-23",
    max: "2027-01-31",
    isDayDisabled: (day: string) => [0, 6].includes(new Date(`${day}T12:00`).getDay()) || day === "2026-12-25",
  },
}

/** A week that starts in one month and ends in the next is named after the month of most of its days. */
export const SundayFirst: Story = { args: { weekStartsOn: 0, defaultValue: "2026-12-01", today: "2026-12-01" } }

/** The screen already says what the day is for. */
export const HiddenLabel: Story = { args: { hideLabel: true } }

export const Disabled: Story = { args: { defaultValue: "2026-12-24", disabled: true } }

/** The browser refuses to send the form until a day is chosen; the chosen day is shown below. */
export const RequiredInForm: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [sent, setSent] = React.useState("")
    return (
      <form
        aria-label="Marcação"
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          setSent(String(new FormData(event.currentTarget).get("dia")))
        }}
      >
        <WeekDayPicker id="dia-obrigatorio" label="Dia da consulta" name="dia" today="2026-12-23" min="2026-12-23" required />
        <Button type="submit" className="justify-self-start">Continuar</Button>
        {sent && <p role="status">Enviado: {sent}</p>}
      </form>
    )
  },
}
