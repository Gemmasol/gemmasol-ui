import type { Meta, StoryObj } from "@storybook/react-vite";

import { Checkbox, RadioGroup, RadioTileGroup, Toggle } from "./choice.js";
import { Tag } from "./tag.js";

const meta = {
  title: "Forms/Choices",
  component: Checkbox,
  subcomponents: { RadioGroup, RadioTileGroup, Toggle } as never,
  args: { id: "aceito", label: "Mostrar arquivados" },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const CheckboxDefault: Story = { name: "Checkbox" };

export const CheckboxStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-3">
      <Checkbox id="c1" label="Por marcar" />
      <Checkbox id="c2" label="Marcado" defaultChecked />
      <Checkbox id="c3" label="Parcial" checked="indeterminate" />
      <Checkbox id="c4" label="Desativado" disabled />
    </div>
  ),
};

const contact = [{ value: "email", label: "E-mail" }, { value: "telefone", label: "Telefone" }, { value: "carta", label: "Carta", disabled: true }];

export const Radios: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-6">
      <RadioGroup legend="Contacto preferido" name="contacto" defaultValue="email" options={contact} />
      <RadioGroup legend="Contacto preferido (vertical)" name="contacto-v" orientation="vertical" defaultValue="telefone" options={contact} />
    </div>
  ),
};

/** For a few options that each need more than a short label. */
export const RadioTiles: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <RadioTileGroup
      legend="Plano"
      name="plano"
      columns={2}
      defaultValue="equipa"
      options={[
        { value: "base", label: "Base", description: "Para uma pessoa." },
        { value: "equipa", label: <>Equipa <Tag type="blue" size="sm">Recomendado</Tag></>, description: "Até 10 pessoas, com permissões." },
        { value: "empresa", label: "Empresa", description: "Várias equipas e apoio dedicado." },
        { value: "rede", label: "Rede", description: "Indisponível.", disabled: true },
      ]}
    />
  ),
};

export const RadioTilesInvalid: Story = {
  parameters: { controls: { disable: true } },
  render: () => <RadioTileGroup legend="Formato" name="formato" columns={2} invalid options={[{ value: "video", label: "Videochamada", description: "30 minutos." }, { value: "presencial", label: "Presencial", description: "No seu escritório." }]} />,
};

export const Toggles: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap gap-8">
      <Toggle id="t1" label="Notificações" defaultChecked />
      <Toggle id="t2" label="Modo de férias" />
      <Toggle id="t3" label="Indisponível" disabled />
    </div>
  ),
};
