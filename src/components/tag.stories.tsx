import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge, Tag, type TagType } from "./tag.js";

const colours: TagType[] = ["gray", "cool-gray", "warm-gray", "red", "magenta", "purple", "blue", "cyan", "teal", "green", "yellow", "outline"];
const priorities: { type: TagType; label: string }[] = [
  { type: "vermelho", label: "Emergente" },
  { type: "laranja", label: "Muito urgente" },
  { type: "amarelo", label: "Urgente" },
  { type: "verde", label: "Pouco urgente" },
  { type: "azul", label: "Não urgente" },
];

const meta = {
  title: "Data/Tag",
  component: Tag,
  subcomponents: { Badge } as never,
  args: { children: "Confirmado", type: "blue", size: "md" },
  argTypes: { type: { control: "select", options: [...colours, ...priorities.map((priority) => priority.type)] }, size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** A colour never carries meaning alone: the text names it. */
export const Colours: Story = { parameters: { controls: { disable: true } }, render: () => <div className="flex flex-wrap gap-2">{colours.map((type) => <Tag key={type} type={type}>{type}</Tag>)}</div> };
/** Manchester priorities, filled: the most urgent are the loudest. */
export const Priorities: Story = { parameters: { controls: { disable: true } }, render: () => <div className="flex flex-wrap gap-2">{priorities.map(({ type, label }) => <Tag key={type} type={type}>{label}</Tag>)}</div> };
/** `Badge` offers four tones by meaning. */
export const Badges: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div className="flex flex-wrap gap-2"><Badge>Rascunho</Badge><Badge tone="brand">Novo</Badge><Badge tone="warning">A expirar</Badge><Badge tone="danger">Suspenso</Badge></div>,
};
