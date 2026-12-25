import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field } from "./field.js";
import { ComboBox, DatePicker, DateTimeField, TimeInput, type ComboOption } from "./pickers.js";

const countries: ComboOption[] = [
  { value: "cv", label: "Cabo Verde", description: "CV" },
  { value: "pt", label: "Portugal", description: "PT" },
  { value: "sn", label: "Senegal", description: "SN" },
  { value: "st", label: "São Tomé e Príncipe", description: "ST" },
];
const products: ComboOption[] = [
  { value: "101", label: "Papel A4", detail: "Resma de 500 folhas", tags: [{ label: "Em stock", type: "green" }], group: "Catálogo" },
  { value: "102", label: "Papel A3", detail: "Resma de 250 folhas", tags: [{ label: "Esgotado", type: "red" }], disabled: true, group: "Catálogo" },
];

const meta = {
  title: "Forms/Pickers",
  component: ComboBox,
  subcomponents: { DatePicker, TimeInput, DateTimeField } as never,
  args: { id: "pais", options: countries, placeholder: "Ex.: cabo" },
  decorators: [(Story) => <div className="max-w-xl bg-[var(--gds-layer-01)] p-4"><Story /></div>],
} satisfies Meta<typeof ComboBox>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Filters a fixed list as the user types; case and accents are ignored. */
export const Combo: Story = { render: (args) => <Field id="pais" label="País"><ComboBox {...args} name="pais" /></Field> };

/** `search` is called 200 ms after typing stops; `options` are offered before that. */
export const ComboWithSearch: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field id="produto" label="Produto" hint="Experimente «papel».">
      <ComboBox
        id="produto"
        options={[{ value: "fav", label: "Caneta azul", detail: "Caixa de 50", group: "Favoritos" }]}
        search={async (query) => products.filter((product) => product.label.toLowerCase().includes(query.toLowerCase()))}
        placeholder="Nome do produto"
        aria-describedby="produto-hint"
      />
    </Field>
  ),
};

/** Typed as dd/mm/aaaa or chosen in the calendar; submits `YYYY-MM-DD`. */
export const DateField: Story = {
  parameters: { controls: { disable: true } },
  name: "Date",
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id="inicio" label="Data de início" required hint="A partir de 21/12/2026."><DatePicker id="inicio" name="inicio" defaultValue="2026-12-23" min="2026-12-21" required aria-describedby="inicio-hint" /></Field>
      <Field id="validade" label="Validade" error="A validade já passou."><DatePicker id="validade" defaultValue="2026-01-02" aria-invalid aria-describedby="validade-error" /></Field>
      <Field id="registo" label="Data de registo"><DatePicker id="registo" defaultValue="2026-12-21" disabled /></Field>
    </div>
  ),
};

/** 24-hour time, typed or chosen from slots of `step` minutes; submits `HH:MM`. */
export const Time: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Field id="hora" label="Hora"><TimeInput id="hora" name="hora" defaultValue="09:30" min="08:00" max="18:00" step={15} className="w-32" /></Field>,
};

/** Date and time as one value: `YYYY-MM-DDTHH:MM`. */
export const DateAndTime: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-4">
      <DateTimeField id="de" name="de" label="De" defaultValue="2026-12-23T09:00" required />
      <DateTimeField id="ate" name="ate" label="Até" defaultValue="2026-12-23T08:00" required error="O fim tem de ser depois do início." />
    </div>
  ),
};
