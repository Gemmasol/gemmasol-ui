import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pencil } from "lucide-react";

import { Button } from "./button.js";
import { GradientTile, Tile } from "./tile.js";

const meta = {
  title: "Layout/Tile",
  component: Tile,
  subcomponents: { GradientTile } as never,
  args: { title: "Horário", description: "Segunda a sexta-feira.", children: "09:00 – 18:00" },
  argTypes: { actions: { control: false } },
} satisfies Meta<typeof Tile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithActions: Story = { args: { actions: <Button size="sm" variant="ghost"><Pencil aria-hidden="true" />Alterar</Button> } };
/** A call to action on public pages: one per page at most. */
export const Gradient: Story = {
  parameters: { controls: { disable: true } },
  render: () => <GradientTile align="center" title="Pronto para começar?" description="Mostramos-lhe o produto em 30 minutos." actions={<><Button size="lg" variant="inverse">Pedir demonstração</Button><Button size="lg" variant="inverse-tertiary">Ver preços</Button></>} />,
};
