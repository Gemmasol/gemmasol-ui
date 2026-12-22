import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field } from "./field.js";
import { MultiSelect } from "./multi-select.js";

const meta = {
  title: "Forms/MultiSelect",
  component: MultiSelect,
  args: {
    id: "pessoas",
    name: "pessoas",
    placeholder: "Escolha as pessoas",
    options: [
      { value: "ana", label: "Ana Fortes", detail: "Vendas" },
      { value: "joao", label: "João Brito", detail: "Suporte" },
      { value: "ilda", label: "Ilda Mendes", detail: "Operações" },
      { value: "rui", label: "Rui Tavares", detail: "Ausente", disabled: true },
      { value: "sara", label: "Sara Lima", detail: "Vendas" },
    ],
  },
  render: (args) => <div className="max-w-md bg-[var(--cds-layer-01)] p-4"><Field id="pessoas" label="Pessoas"><MultiSelect {...args} /></Field></div>,
} satisfies Meta<typeof MultiSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = { args: { defaultValue: ["joao", "ilda"] } };
/** At the limit the other options are disabled, and the list says so. */
export const WithLimit: Story = { args: { max: 2, defaultValue: ["ana", "joao"] } };
export const Disabled: Story = { args: { disabled: true } };
