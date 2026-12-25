import type { Meta, StoryObj } from "@storybook/react-vite";

import { formatCve } from "../lib/format.js";
import { chartColours } from "./chart-colours.js";
import { BarList, ColumnChart, LineChart, Sparkline, StatTile } from "./charts.js";
import { Tile } from "./tile.js";

const days = ["01/12", "02/12", "03/12", "04/12", "05/12", "06/12", "07/12"];
const entries = [12_000, 8_500, 0, 15_200, 9_800, 11_000, 4_000];
const exits = [2_000, 0, 6_500, 1_200, 0, 18_000, 800];

const meta = {
  title: "Data/Charts",
  component: ColumnChart,
  subcomponents: { LineChart, BarList, Sparkline, StatTile } as never,
  args: {
    label: "Entradas e saídas por dia",
    categories: days,
    series: [
      { key: "entradas", name: "Entradas", colour: chartColours.entries, values: entries },
      { key: "saidas", name: "Saídas", colour: chartColours.exits, values: exits },
    ],
  },
  argTypes: { unit: { control: "inline-radio", options: ["cve", "count", "decimal"] } },
  render: (args) => <Tile title={args.label}><ColumnChart {...args} /></Tile>,
} satisfies Meta<typeof ColumnChart>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Every chart carries its figures as a table, under «Ver valores». */
export const Columns: Story = {};
export const Empty: Story = { args: { categories: [], series: [] } };
export const Line: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Tile title="Saldo por dia"><LineChart label="Saldo por dia" categories={days} series={{ key: "saldo", name: "Saldo", colour: chartColours.balance, values: [160_000, 168_500, 162_000, 176_000, 185_800, 178_800, 182_000] }} /></Tile>,
};
export const Bars: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Tile title="Por categoria"><BarList label="Por categoria" colour={chartColours.entries} rows={[{ label: "Serviços", value: 61_000 }, { label: "Formação", value: 18_200 }, { label: "Vendas", value: 5_000 }]} /></Tile>,
};
export const Stats: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-px sm:grid-cols-3">
      <StatTile label="Entradas" value={formatCve(84_200)} delta={{ text: "+12% vs. período anterior", trend: "up", good: true }} />
      <StatTile label="Saídas" value={formatCve(32_300)} delta={{ text: "+30% vs. período anterior", trend: "up", good: false }} />
      <StatTile label="Resultado" value={formatCve(51_900)} delta={{ text: "Igual ao período anterior", trend: "flat", good: null }} hint="Entradas − saídas" />
    </div>
  ),
};
/** A null is a gap in the measurements. */
export const Sparklines: Story = { parameters: { controls: { disable: true } }, render: () => <Sparkline label="De 4,4 a 7,8" values={[4.4, null, 6.7, 7.8]} /> };
