import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check, ChevronDown, Globe, Search, UserRound } from "lucide-react";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu.js";
import { MegaNavigation } from "./mega-navigation.js";
import { SiteBar, SiteBarAction } from "./site-bar.js";

const sites = [
  { label: "Portal", href: "#portal" },
  { label: "Loja online", href: "#loja" },
  { label: "Área reservada", href: "#area-reservada", current: true },
];

function Language() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SiteBarAction label="Português" icon={<Globe aria-hidden="true" />} trailing={<ChevronDown aria-hidden="true" className="size-4" />} aria-label="Idioma: Português" />
      </DropdownMenuTrigger>
      <DropdownMenuContent size="sm">
        <DropdownMenuItem trailing={<Check aria-hidden="true" className="size-4" />}>Português</DropdownMenuItem>
        <DropdownMenuItem>English</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const actions = (
  <>
    <Language />
    <SiteBarAction label="Pesquisar" icon={<Search aria-hidden="true" />} />
    <SiteBarAction label="Entrar" icon={<UserRound aria-hidden="true" />} href="#entrar" />
  </>
);

const meta = {
  title: "Navigation/SiteBar",
  component: SiteBar,
  subcomponents: { SiteBarAction } as never,
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "200px" } } },
  args: { sites, actions, label: "Sites", containerClassName: "mx-auto max-w-7xl" },
  argTypes: { actions: { control: false }, link: { control: false } },
} satisfies Meta<typeof SiteBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A tab per site, the current one white; the current site's options on the right. Below `md` the options show only their icon. */
export const Default: Story = {};
export const SitesOnly: Story = { args: { actions: undefined } };

/** Above the site's header. The bar scrolls away; the header stays. */
export const WithMegaNavigation: Story = {
  parameters: { docs: { story: { inline: false, height: "420px" } } },
  render: (args) => (
    <div className="min-h-[900px] bg-[var(--cds-background)]">
      <SiteBar {...args} />
      <MegaNavigation
        variant="light"
        brand="Área reservada"
        brandHref="#area-reservada"
        containerClassName="mx-auto max-w-7xl px-4"
        items={[
          { label: "Serviços", sections: [{ title: "Pedidos", links: [{ label: "Novo pedido", href: "#novo" }, { label: "Os meus pedidos", href: "#pedidos" }] }] },
          { label: "Documentos", href: "#documentos" },
          { label: "Contactos", href: "#contactos" },
        ]}
      />
    </div>
  ),
};
