import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button.js";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "./popover.js";

const meta = {
  title: "Feedback/Popover",
  component: Popover,
  subcomponents: { PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription } as never,
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild><Button variant="tertiary">Ver conta</Button></PopoverTrigger>
      <PopoverContent align="start" aria-label="Conta">
        <PopoverHeader><PopoverTitle>Ana Fortes</PopoverTitle><PopoverDescription>Administradora</PopoverDescription></PopoverHeader>
        <Button variant="ghost" size="sm">Terminar sessão</Button>
      </PopoverContent>
    </Popover>
  ),
} satisfies Meta<typeof Popover>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
