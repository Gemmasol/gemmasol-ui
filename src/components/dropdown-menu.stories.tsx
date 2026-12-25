import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronDown, Copy, Download, Eye, FileSpreadsheet, FileText, Pencil, Trash2 } from "lucide-react";
import { fn } from "storybook/test";

import { Button } from "./button.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  OverflowMenu,
} from "./dropdown-menu.js";
import { Modal, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./structure.js";

const meta = {
  title: "Actions/OverflowMenu",
  component: OverflowMenu,
  subcomponents: { DropdownMenu, DropdownMenuItem } as never,
  args: {
    label: "Ações",
    size: "md",
    align: "end",
    items: [
      { label: "Ver", icon: <Eye aria-hidden="true" />, onSelect: fn() },
      { label: "Editar", icon: <Pencil aria-hidden="true" />, onSelect: fn() },
      { label: "Duplicar", icon: <Copy aria-hidden="true" />, onSelect: fn() },
      { label: "Eliminar", icon: <Trash2 aria-hidden="true" />, danger: true, onSelect: fn() },
    ],
  },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] }, align: { control: "inline-radio", options: ["start", "center", "end"] }, items: { control: false } },
} satisfies Meta<typeof OverflowMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Open it with a click, Enter, Space or ↓. The line before "Eliminar" is added for `danger` items. */
export const Default: Story = {};
export const WithoutIcons: Story = { args: { items: [{ label: "Ver" }, { label: "Editar" }, { label: "Eliminar", danger: true }] } };
/** A description says what an action does when its name is not enough. */
export const WithDescriptions: Story = {
  args: {
    items: [
      { label: "Editar", icon: <Pencil aria-hidden="true" />, description: "Nome, contactos e morada" },
      { label: "Suspender", icon: <Eye aria-hidden="true" />, description: "Deixa de entrar até ser reativada", disabled: true },
      { label: "Eliminar", icon: <Trash2 aria-hidden="true" />, description: "Não pode ser desfeito", danger: true },
    ],
  },
};
/** Items with `href` are links; pass the framework's link component in `link`. */
export const Links: Story = { args: { items: [{ label: "Ver ficha", icon: <Eye aria-hidden="true" />, href: "#ficha" }, { label: "Editar", icon: <Pencil aria-hidden="true" />, href: "#editar" }] } };

const people = [
  { name: "Ana Fortes", reference: "1042" },
  { name: "João Brito", reference: "1043" },
  { name: "Ilda Mendes", reference: "1044" },
];

function RowActions() {
  const [rows, setRows] = useState(people);
  const [removing, setRemoving] = useState<(typeof people)[number] | null>(null);
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Referência</TableHead>
            <TableHead className="w-12"><span className="sr-only">Ações</span></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.reference}>
              <TableCell label="Nome">{row.name}</TableCell>
              <TableCell label="Referência">{row.reference}</TableCell>
              <TableCell className="text-right max-sm:justify-end">
                <OverflowMenu
                  label={`Ações de ${row.name}`}
                  items={[
                    { label: "Ver", icon: <Eye aria-hidden="true" />, href: "#ver" },
                    { label: "Editar", icon: <Pencil aria-hidden="true" />, href: "#editar" },
                    { label: "Eliminar", icon: <Trash2 aria-hidden="true" />, danger: true, onSelect: () => setRemoving(row) },
                  ]}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Modal
        open={removing !== null}
        onOpenChange={(open) => !open && setRemoving(null)}
        kind="danger"
        title={`Eliminar ${removing?.name ?? ""}?`}
        description="A pessoa deixa de aparecer na lista. Não pode ser desfeito."
        primaryText="Eliminar"
        onPrimary={() => {
          setRows((current) => current.filter((row) => row !== removing));
          setRemoving(null);
        }}
      />
    </>
  );
}

/** Row actions in a table: a destructive one asks for confirmation in a danger `Modal`. */
export const InATable: Story = {
  parameters: { controls: { disable: true } },
  render: () => <RowActions /> };

/** The parts, for another trigger or groups with a heading. */
export const Composed: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="tertiary">Exportar<ChevronDown aria-hidden="true" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Formato</DropdownMenuLabel>
        <DropdownMenuItem icon={<FileText aria-hidden="true" />} description="Para imprimir">PDF</DropdownMenuItem>
        <DropdownMenuItem icon={<FileSpreadsheet aria-hidden="true" />} description="Para fazer contas">Excel</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Download aria-hidden="true" />}>Descarregar tudo</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
