import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Plus } from "lucide-react";

import { Button } from "./button.js";

const meta = {
  title: "Actions/Button",
  component: Button,
  args: { children: "Guardar", variant: "primary", size: "md", disabled: false, loading: false },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "soft", "tertiary", "ghost", "danger", "danger-tertiary", "danger-ghost", "inverse", "inverse-tertiary", "inverse-ghost", "link"] },
    size: { control: "select", options: ["sm", "md", "lg", "xl", "icon-sm", "icon-md", "icon-lg"] },
    asChild: { control: false },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

/** One primary per area; the others step down from it: secondary, soft, tertiary, ghost. */
export const Kinds: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button>Guardar</Button>
      <Button variant="secondary">Cancelar</Button>
      <Button variant="soft">Duplicar</Button>
      <Button variant="tertiary">Exportar</Button>
      <Button variant="ghost">Ver detalhes</Button>
      <Button variant="danger">Eliminar</Button>
      <Button variant="danger-tertiary">Eliminar</Button>
      <Button variant="danger-ghost">Remover</Button>
      <Button variant="link">Saber mais</Button>
    </div>
  ),
};

const surfaces = [["Azul", "bg-[var(--gds-color-blue-60)]"], ["Escuro", "bg-[var(--gds-color-gray-100)]"]] as const;

/** Only on a blue or dark surface: a call to action, a dark header. */
export const Inverse: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-4">
      {surfaces.map(([name, background]) => (
        <div key={name} className={`flex flex-wrap gap-3 p-6 ${background}`}>
          <Button variant="inverse">Pedir demonstração</Button>
          <Button variant="inverse-tertiary">Ver preços</Button>
          <Button variant="inverse-ghost">Saber mais</Button>
          <Button variant="inverse-ghost" selected>Selecionado</Button>
          <Button variant="inverse" loading loadingText="A enviar…">Enviar</Button>
          <Button variant="inverse-tertiary" disabled>Indisponível</Button>
        </div>
      ))}
    </div>
  ),
};

/** The spinner takes the icon's place and a second press does nothing. */
export const Loading: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button icon={Plus} loading loadingText="A guardar…">Guardar</Button>
      <Button variant="soft" loading>Duplicar</Button>
      <Button variant="tertiary" loading>Exportar</Button>
      <Button variant="ghost" loading>Atualizar</Button>
      <Button variant="danger" loading loadingText="A eliminar…">Eliminar</Button>
    </div>
  ),
};

function Filters() {
  const [state, setState] = useState("Todos");
  return (
    <div role="group" aria-label="Estado" className="flex flex-wrap">
      {["Todos", "Ativos", "Arquivados"].map((name) => <Button key={name} variant="ghost" selected={state === name} onClick={() => setState(name)}>{name}</Button>)}
    </div>
  );
}

/** A filter or a view that is on or off. Announced with `aria-pressed`. */
export const Selected: Story = { parameters: { controls: { disable: true } }, render: () => <Filters /> };

/** 32, 40 (default), 48 and 64 px. The last is for modal footers: its text sits at the top left. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Pequeno</Button>
      <Button size="md">Médio</Button>
      <Button size="lg">Grande</Button>
      <Button size="xl" className="w-48">Rodapé de modal</Button>
    </div>
  ),
};

/** `icon` goes after the text, as in Carbon. For an icon alone, use `IconButton`. */
export const WithIcon: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button icon={Plus}>Novo registo</Button>
      <Button variant="tertiary" icon={ArrowRight}>Continuar</Button>
    </div>
  ),
};

/** Filling the width, as in a sign-in form: the text on the left edge, the icon on the right. */
export const FullWidth: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-sm gap-4">
      <Button size="lg" icon={ArrowRight} className="w-full">Entrar</Button>
      <Button size="lg" icon={ArrowRight} loading loadingText="A entrar…" className="w-full">Entrar</Button>
      <Button size="lg" variant="tertiary" className="w-full justify-start">Criar conta</Button>
    </div>
  ),
};

export const Disabled: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button disabled>Guardar</Button>
      <Button variant="tertiary" disabled>Exportar</Button>
      <Button variant="ghost" disabled>Ver detalhes</Button>
    </div>
  ),
};

/** `asChild` puts the button's look on another element, such as the framework's link. */
export const AsLink: Story = { args: { asChild: true, children: <a href="#destino">Abrir</a> } };

/** A link with the icon after its text. */
export const AsLinkWithIcon: Story = { args: { asChild: true, icon: ArrowRight, variant: "tertiary", children: <a href="#destino">Saber mais</a> } };
