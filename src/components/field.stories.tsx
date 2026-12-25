import type { Meta, StoryObj } from "@storybook/react-vite";

import { controlClassName, Field, MoneyInput, NumberInput, TextArea, TextAreaField, TextField, TextInput } from "./field.js";

const meta = {
  title: "Forms/Text fields",
  component: TextField,
  subcomponents: { Field, TextInput, TextAreaField, TextArea, NumberInput, MoneyInput } as never,
  args: { id: "nome", label: "Nome completo", placeholder: "Ex.: Inês Lopes", autoComplete: "off" },
  decorators: [(Story) => <div className="max-w-md bg-[var(--gds-layer-01)] p-4"><Story /></div>],
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Required: Story = { args: { required: true } };
export const WithHint: Story = { args: { id: "nif", label: "NIF", hint: "9 algarismos.", placeholder: undefined, inputMode: "numeric" } };
/** The error takes the hint's place: Carbon shows one message at a time. */
export const WithError: Story = { args: { id: "telefone", label: "Telefone", placeholder: undefined, defaultValue: "99", hint: "7 algarismos.", error: "Indique um telefone com 7 algarismos." } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "Inês Lopes" } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: "Inês Lopes" } };

export const Multiline: Story = {
  parameters: { controls: { disable: true } },
  render: () => <TextAreaField id="notas" label="Observações" rows={3} hint="Até 500 caracteres." />,
};

/** `Field` gives the label and the message to any control. */
export const FieldWithControl: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-4">
      <Field id="pesquisa" label="Pesquisa" hint="Nome ou telefone."><TextInput id="pesquisa" type="search" aria-describedby="pesquisa-hint" /></Field>
      <Field id="nota" label="Nota"><TextArea id="nota" rows={3} /></Field>
      <Field id="nativo" label="Controlo nativo com controlClassName"><input id="nativo" className={controlClassName} /></Field>
    </div>
  ),
};

export const NumberField: Story = {
  parameters: { controls: { disable: true } },
  name: "Number",
  render: () => <Field id="quantidade" label="Quantidade"><NumberInput id="quantidade" name="quantidade" defaultValue={2} min={1} max={10} /></Field>,
};

/** Whole escudos: accepts digits only and submits them without spaces. */
export const Money: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Field id="valor" label="Valor"><MoneyInput id="valor" name="valor" defaultValue="2500" /></Field>,
};
