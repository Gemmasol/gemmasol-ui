import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inbox, Plus } from "lucide-react";

import { Button } from "./button.js";
import { EmptyState, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableToolbar } from "./structure.js";
import { Tag, type TagType } from "./tag.js";

const rows: { name: string; reference: string; state: string; tag: TagType }[] = [
  { name: "Ana Fortes", reference: "1042", state: "Ativo", tag: "green" },
  { name: "João Brito", reference: "1043", state: "Convidado", tag: "blue" },
  { name: "Ilda Mendes", reference: "1044", state: "Suspenso", tag: "red" },
];

function Rows({ items }: { items: typeof rows }) {
  return (
    <>
      <TableHeader><TableRow><TableHead>Nome</TableHead><TableHead>Referência</TableHead><TableHead>Estado</TableHead></TableRow></TableHeader>
      <TableBody>
        {items.map((row) => (
          <TableRow key={row.reference}>
            <TableCell label="Nome">{row.name}</TableCell>
            <TableCell label="Referência">{row.reference}</TableCell>
            <TableCell label="Estado"><Tag type={row.tag}>{row.state}</Tag></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

const meta = {
  title: "Data/Table",
  component: Table,
  subcomponents: { TableToolbar, TableCell, EmptyState } as never,
  args: { size: "md", stickyHeader: false },
  argTypes: { size: { control: "inline-radio", options: ["xs", "sm", "md", "lg"] } },
  render: (args) => <Table {...args}><Rows items={rows} /></Table>,
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

/** On phones each row becomes a card and each cell shows its `label`. */
export const Default: Story = {};
export const Compact: Story = { args: { size: "sm" } };

function Searchable() {
  const [query, setQuery] = useState("");
  const found = rows.filter((row) => row.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <TableToolbar searchLabel="Pesquisar pessoas" onSearch={setQuery}><Button><Plus aria-hidden="true" />Nova pessoa</Button></TableToolbar>
      {found.length ? <Table><Rows items={found} /></Table> : <EmptyState icon={<Inbox />} title="Nenhuma pessoa encontrada">Experimente outro nome.</EmptyState>}
    </div>
  );
}

export const WithToolbar: Story = { parameters: { controls: { disable: true } }, render: () => <Searchable /> };
export const Empty: Story = {
  parameters: { controls: { disable: true } },
  name: "EmptyState",
  render: () => <EmptyState icon={<Inbox />} title="Ainda não há registos" action={<Button>Criar o primeiro</Button>}>Os registos criados pela equipa aparecem aqui.</EmptyState>,
};
