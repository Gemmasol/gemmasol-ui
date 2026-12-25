import type { Meta, StoryObj } from "@storybook/react-vite";
import { CalendarDays, ChevronRight, FileText, Trash2, UserRound } from "lucide-react";

import { ListTile } from "./list-tile.js";
import { RecordList } from "./record-list.js";
import { Tag } from "./tag.js";

const meta = {
  title: "Data/ListTile",
  component: ListTile,
  args: { title: "Relatório mensal", description: "Atualizado a 12 de dezembro", leading: <FileText aria-hidden="true" />, size: "md", danger: false },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] }, leading: { control: false }, trailing: { control: false }, as: { control: false } },
  render: (args) => <div className="max-w-md bg-[var(--gds-layer-01)]"><ListTile {...args} /></div>,
} satisfies Meta<typeof ListTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const TitleOnly: Story = { args: { description: undefined } };
/** A destructive row: red text and icon. */
export const Danger: Story = { args: { title: "Eliminar conta", description: "Apaga os dados e não pode ser desfeito.", leading: <Trash2 aria-hidden="true" />, danger: true } };

/** In a `RecordList`, each tile is a list item (`as="li"`); a link keeps the whole row clickable. */
export const InAList: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <RecordList className="max-w-md">
      <ListTile as="li" size="lg" leading={<UserRound aria-hidden="true" />} title="Ana Fortes" description="Administração" trailing={<Tag type="green">Ativo</Tag>} />
      <ListTile as="li" size="lg" leading={<UserRound aria-hidden="true" />} title="João Brito" description="Suporte" trailing={<Tag type="blue">Convidado</Tag>} />
      <li>
        <ListTile as="a" href="#agenda" size="lg" leading={<CalendarDays aria-hidden="true" />} title="Ver a agenda" trailing={<ChevronRight aria-hidden="true" className="size-4" />} className="hover:bg-[var(--gds-layer-hover-01)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--gds-focus)]" />
      </li>
    </RecordList>
  ),
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-md gap-2 bg-[var(--gds-layer-01)]">
      <ListTile size="sm" title="Pequeno, 32 px" />
      <ListTile size="md" title="Médio, 40 px" />
      <ListTile size="lg" title="Grande, 48 px" />
    </div>
  ),
};
