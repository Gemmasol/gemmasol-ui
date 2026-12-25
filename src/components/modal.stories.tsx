import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button.js";
import { TextField } from "./field.js";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Modal } from "./structure.js";

const meta = {
  title: "Feedback/Modal",
  component: Modal,
  subcomponents: { Dialog, DialogContent } as never,
  args: { open: false, onOpenChange: () => {}, title: "Publicar alterações", description: "Ficam visíveis para toda a equipa.", kind: "transactional", primaryText: "Publicar", size: "sm" },
  argTypes: { status: { control: "inline-radio", options: ["neutral", "info", "success", "warning", "danger"] }, kind: { control: "select", options: ["transactional", "danger", "passive"] }, size: { control: "select", options: ["xs", "sm", "md", "lg"] }, open: { control: false } },
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant={args.kind === "danger" ? "danger" : "primary"} onClick={() => setOpen(true)}>Abrir modal</Button>
        <Modal {...args} open={open} onOpenChange={setOpen} onPrimary={() => setOpen(false)} />
      </>
    );
  },
} satisfies Meta<typeof Modal>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Transactional: Story = {};
export const Danger: Story = { args: { kind: "danger", label: "Relatório anual", title: "Eliminar o relatório?", description: "Esta ação não pode ser anulada.", primaryText: "Eliminar" } };
/** Information only: no footer, closed with × or Escape. */
export const Passive: Story = { args: { kind: "passive", title: "Sobre esta lista", description: "Mostra os registos dos últimos 30 dias." } };

/** Three actions at most: the third is a ghost button on the left. */
export const ThreeButtons: Story = { args: { title: "Configurar o relatório", description: "Passo 2 de 3.", tertiaryText: "Anterior", primaryText: "Seguinte" } };
/** Taller than the screen: the text scrolls; title, buttons and × stay, 16 px from the top and bottom. */
export const LongContent: Story = {
  args: {
    title: "Termos de utilização",
    description: "Leia antes de aceitar.",
    primaryText: "Aceitar",
    children: Array.from({ length: 30 }, (_, index) => <p key={index}>{index + 1}. O registo fica disponível para as pessoas da equipa com permissão para o consultar.</p>),
  },
};

/** `status` says how the moment feels; `neutral` is the default and the same as without it. */
export const Neutral: Story = { args: { status: "neutral" } };
export const StatusInfo: Story = { args: { status: "info", kind: "passive", title: "Há uma nova versão", description: "Atualize a página quando terminar o que está a fazer." } };
export const StatusSuccess: Story = { args: { status: "success", title: "Alterações publicadas", description: "A equipa já as pode ver.", primaryText: "Ver página", secondaryText: "Fechar" } };
export const StatusWarning: Story = { args: { status: "warning", title: "Sair sem guardar?", description: "Perde as alterações feitas neste formulário.", primaryText: "Sair" } };
export const StatusDanger: Story = { args: { status: "danger", kind: "danger", title: "Eliminar o relatório?", description: "Esta ação não pode ser anulada.", primaryText: "Eliminar" } };

/** The parts, for a modal with its own content such as a form. */
export const DialogWithForm: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Dialog>
      <DialogTrigger asChild><Button>Convidar pessoa</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Convidar pessoa</DialogTitle>
          <DialogDescription>Enviamos um convite por e-mail.</DialogDescription>
        </DialogHeader>
        <TextField id="convite" label="E-mail" type="email" required />
        <DialogFooter>
          <DialogClose asChild><Button variant="secondary" size="xl" className="w-full">Cancelar</Button></DialogClose>
          <Button size="xl" className="w-full">Enviar convite</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
