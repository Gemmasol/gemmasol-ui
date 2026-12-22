import type { Meta, StoryObj } from "@storybook/react-vite";

import { MegaNavigation } from "./mega-navigation.js";

const meta = {
  title: "Navigation/MegaNavigation",
  component: MegaNavigation,
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "460px" } } },
  args: {
    brand: "Produto",
    brandHref: "#inicio",
    variant: "dark",
    containerClassName: "container mx-auto",
    action: { label: "Pedir demonstração", href: "#demonstracao" },
    items: [
      {
        label: "Soluções",
        current: true,
        sections: [
          { title: "Trabalho", links: [{ label: "Projetos", href: "#projetos", description: "Planeamento e entregas." }, { label: "Equipas", href: "#equipas", description: "Pessoas e permissões." }] },
          { title: "Dados", links: [{ label: "Relatórios", href: "#relatorios", description: "Indicadores por período." }, { label: "Documentação", href: "https://example.com", external: true, description: "Guias de utilização." }] },
        ],
        feature: { overline: "Novo", label: "Painel", href: "#painel", description: "O essencial do dia num só ecrã." },
        footer: { text: "Não sabe por onde começar?", link: { label: "Fale connosco", href: "#contacto" } },
      },
      { label: "Preços", href: "#precos" },
      { label: "Contacto", href: "#contacto" },
    ],
  },
  argTypes: { variant: { control: "inline-radio", options: ["dark", "light", "transparent"] }, link: { control: false }, brand: { control: false }, brandReversed: { control: false } },
  render: (args) => (
    <div className="min-h-[900px] bg-[var(--cds-color-blue-100)]">
      <MegaNavigation {...args} />
    </div>
  ),
} satisfies Meta<typeof MegaNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Below `lg` the same items become a full-width menu. */
export const Dark: Story = {};
export const Light: Story = { args: { variant: "light" } };
/** Over a hero: it turns light once the page scrolls. */
export const Transparent: Story = { args: { variant: "transparent" } };
