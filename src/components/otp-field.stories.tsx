import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button.js";
import { OtpField } from "./otp-field.js";

const meta = {
  title: "Forms/OtpField",
  component: OtpField,
  args: { id: "codigo", label: "Código de verificação", hint: "Enviámos 6 algarismos para o número terminado em 42.", length: 6, characters: "numeric", masked: false, disabled: false },
  argTypes: { characters: { control: "inline-radio", options: ["numeric", "alphanumeric"] } },
  render: (args) => <div className="max-w-md bg-[var(--cds-layer-01)] p-4"><OtpField {...args} /></div>,
} satisfies Meta<typeof OtpField>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Type, paste the whole code, or let the phone offer it from the SMS. */
export const Default: Story = {};
export const WithError: Story = { args: { defaultValue: "120", error: "O código tem 6 algarismos." } };
export const Masked: Story = { args: { masked: true, defaultValue: "4821" } };
export const Letters: Story = { args: { label: "Código de acesso", hint: "8 caracteres, letras e algarismos.", characters: "alphanumeric", length: 8 } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "482193" } };
export const FourDigits: Story = { args: { label: "PIN", hint: undefined, length: 4, masked: true } };

/** With `autoSubmit`, the form is sent as soon as the last box is filled; the button stays for who prefers it. */
export const InAForm: Story = {
  render: (args) => (
    <form className="grid max-w-md gap-4 bg-[var(--cds-layer-01)] p-4" onSubmit={(event) => event.preventDefault()}>
      <OtpField {...args} autoSubmit />
      <Button type="submit" className="w-fit">Confirmar</Button>
    </form>
  ),
};
