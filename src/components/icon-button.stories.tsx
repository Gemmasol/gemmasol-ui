import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutGrid, List, Pencil, Trash2 } from "lucide-react";

import { IconButton } from "./icon-button.js";

const meta = {
  title: "Actions/IconButton",
  component: IconButton,
  args: { label: "Alterar", children: <Pencil aria-hidden="true" />, variant: "ghost", size: "md" },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "soft", "tertiary", "ghost", "danger", "danger-tertiary", "danger-ghost", "inverse", "inverse-tertiary", "inverse-ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    side: { control: "inline-radio", options: ["top", "right", "bottom", "left"] },
    children: { control: false },
    asChild: { control: false },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Hover or focus it to see its label. */
export const Default: Story = {};
export const Kinds: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton label="Alterar"><Pencil aria-hidden="true" /></IconButton>
      <IconButton label="Alterar o nome" variant="soft"><Pencil aria-hidden="true" /></IconButton>
      <IconButton label="Alterar a morada" variant="tertiary"><Pencil aria-hidden="true" /></IconButton>
      <IconButton label="Eliminar" variant="danger-ghost"><Trash2 aria-hidden="true" /></IconButton>
      <IconButton label="A guardar" loading><Pencil aria-hidden="true" /></IconButton>
      <IconButton label="Alterar (sem permissão)" disabled><Pencil aria-hidden="true" /></IconButton>
    </div>
  ),
};

function Views() {
  const [view, setView] = useState("lista");
  return (
    <div role="group" aria-label="Vista" className="flex">
      <IconButton label="Lista" selected={view === "lista"} onClick={() => setView("lista")}><List aria-hidden="true" /></IconButton>
      <IconButton label="Grelha" selected={view === "grelha"} onClick={() => setView("grelha")}><LayoutGrid aria-hidden="true" /></IconButton>
    </div>
  );
}

export const Selected: Story = { parameters: { controls: { disable: true } }, render: () => <Views /> };
