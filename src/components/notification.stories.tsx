import type { Meta, StoryObj } from "@storybook/react-vite";

import { InlineNotification } from "./notification.js";

const meta = {
  title: "Feedback/InlineNotification",
  component: InlineNotification,
  args: { kind: "info", title: "Detalhes indisponíveis", children: "Pode continuar a trabalhar; voltamos a tentar dentro de momentos." },
  argTypes: { kind: { control: "select", options: ["info", "success", "warning", "error"] }, onClose: { control: false } },
} satisfies Meta<typeof InlineNotification>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Errors are announced at once (`role="alert"`), the rest politely. */
export const Kinds: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-3">
      <InlineNotification kind="error" title="Não foi possível guardar.">Verifique a ligação e tente outra vez.</InlineNotification>
      <InlineNotification kind="warning" title="Alterações por guardar.">Guarde antes de sair.</InlineNotification>
      <InlineNotification kind="success" title="Registo guardado." />
      <InlineNotification kind="info" title="Nova versão disponível">Atualize a página quando terminar.</InlineNotification>
    </div>
  ),
};
export const Closable: Story = { args: { onClose: () => {} } };
