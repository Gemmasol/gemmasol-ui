import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProgressIndicator, StepList, type ProgressStep } from "./progress.js";

const steps: ProgressStep[] = [
  { label: "Dados", secondaryLabel: "Nome e contacto", state: "complete" },
  { label: "Morada", state: "invalid" },
  { label: "Pagamento", state: "incomplete" },
  { label: "Confirmação", state: "incomplete" },
];

const meta = {
  title: "Navigation/Progress",
  component: ProgressIndicator,
  subcomponents: { StepList } as never,
  args: { steps, currentIndex: 2, "aria-label": "Passos do pedido" },
  argTypes: { onSelect: { control: false } },
} satisfies Meta<typeof ProgressIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function Selectable() {
  const [current, setCurrent] = useState(0);
  return <ProgressIndicator aria-label="Passos do pedido" steps={steps} currentIndex={current} onSelect={setCurrent} reachableIndex={2} />;
}

/** With `onSelect`, reachable steps are buttons. */
export const WithSelection: Story = { parameters: { controls: { disable: true } }, render: () => <Selectable /> };

/** Greyed out and never a button. Disabled text is exempt from the contrast rule (WCAG 1.4.3). */
export const DisabledStep: Story = {
  args: { steps: steps.map((step, index) => (index === 3 ? { ...step, disabled: true } : step)) },
  parameters: { a11y: { config: { rules: [{ id: "color-contrast", enabled: false }] } } },
};

/** Informational only: what happens next. */
export const Steps: Story = {
  parameters: { controls: { disable: true } },
  name: "StepList",
  render: () => <StepList steps={[{ title: "Envie o pedido", description: "Demora cerca de 2 minutos." }, { title: "Confirmamos os dados", description: "Respondemos no dia útil seguinte." }, { title: "Comece a usar" }]} />,
};
