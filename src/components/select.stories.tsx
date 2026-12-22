import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field } from "./field.js";
import { Select } from "./select.js";

const meta = {
  title: "Forms/Select",
  component: Select,
  args: {
    id: "categoria",
    name: "categoria",
    placeholder: "Escolha uma categoria",
    options: [
      { value: "consultoria", label: "Consultoria" },
      { value: "formacao", label: "Formação" },
      { value: "suporte", label: "Suporte" },
      { value: "outro", label: "Outro (indisponível)", disabled: true },
    ],
  },
  render: (args) => <div className="max-w-md bg-[var(--gds-layer-01)] p-4"><Field id="categoria" label="Categoria"><Select {...args} /></Field></div>,
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = { args: { defaultValue: "formacao" } };
/** An option may have the empty value: "none" is then a choice, not a missing one. */
export const EmptyIsAChoice: Story = { args: { defaultValue: "", options: [{ value: "", label: "Sem categoria" }, { value: "suporte", label: "Suporte" }] } };
export const WithError: Story = {
  render: (args) => <div className="max-w-md bg-[var(--gds-layer-01)] p-4"><Field id="categoria" label="Categoria" required error="Escolha uma categoria."><Select {...args} required aria-invalid aria-describedby="categoria-error" /></Field></div>,
};
export const Disabled: Story = { args: { disabled: true } };
