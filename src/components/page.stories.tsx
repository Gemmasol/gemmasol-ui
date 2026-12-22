import type { Meta, StoryObj } from "@storybook/react-vite";
import { FolderOpen, Plus } from "lucide-react";

import { Button } from "./button.js";
import { Field, TextInput } from "./field.js";
import { FilterBar } from "./filter-bar.js";
import { PageHeading } from "./page-heading.js";
import { RecordList } from "./record-list.js";
import { Select } from "./select.js";

const meta = {
  title: "Layout/Page",
  component: PageHeading,
  subcomponents: { FilterBar, RecordList } as never,
  args: { title: "Projetos", description: "Todos os projetos da equipa.", icon: <FolderOpen />, actions: <Button><Plus aria-hidden="true" />Novo projeto</Button> },
  argTypes: { icon: { control: false }, actions: { control: false }, back: { control: false } },
} satisfies Meta<typeof PageHeading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Heading: Story = {};

/** A list page: heading, filters (a GET form) and records. */
export const ListPage: Story = {
  render: (args) => (
    <div className="grid gap-4">
      <PageHeading {...args} />
      <FilterBar aria-label="Filtros">
        <Field id="q" label="Nome"><TextInput id="q" name="q" type="search" /></Field>
        <Field id="estado" label="Estado" className="w-48"><Select id="estado" name="estado" defaultValue="" options={[{ value: "", label: "Todos" }, { value: "ativo", label: "Ativo" }]} /></Field>
        <Button type="submit" variant="tertiary">Filtrar</Button>
      </FilterBar>
      <RecordList><li className="p-4">Relatório anual</li><li className="p-4">Novo sítio</li></RecordList>
    </div>
  ),
};
