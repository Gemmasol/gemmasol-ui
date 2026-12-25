import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button.js";
import { ToastNotification, ToastProvider, useToast } from "./toast.js";

const meta = {
  title: "Feedback/Toast",
  component: ToastNotification,
  subcomponents: { ToastProvider } as never,
  args: { kind: "success", title: "Registo guardado.", children: "Já está disponível na lista." },
  argTypes: { kind: { control: "select", options: ["default", "info", "warning", "success"] }, onClose: { control: false } },
} satisfies Meta<typeof ToastNotification>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Kinds: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-3">
      <ToastNotification title="Lembrete" caption="Agora">Reunião às 15:00.</ToastNotification>
      <ToastNotification kind="info" title="Nova versão disponível">Atualize a página quando terminar.</ToastNotification>
      <ToastNotification kind="warning" title="Sessão a expirar">Guarde o trabalho nos próximos 5 minutos.</ToastNotification>
      <ToastNotification kind="success" title="Registo guardado." />
    </div>
  ),
};

function RaiseToast() {
  const { toast } = useToast();
  return <Button onClick={() => toast({ kind: "success", title: "Registo guardado.", children: "Fecha sozinho ao fim de 5 segundos." })}>Mostrar toast</Button>;
}

/** Put `ToastProvider` once near the root; `useToast()` raises toasts from anywhere below it. */
export const WithProvider: Story = { parameters: { controls: { disable: true } }, render: () => <ToastProvider><RaiseToast /></ToastProvider> };
