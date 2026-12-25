import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, FolderOpen, LayoutDashboard, Search, Settings, Users } from "lucide-react";

import { HeaderActions, HeaderGlobalAction, HeaderName, HeaderSearch, ShellHeader, SideNav, SideNavDivider, SideNavDrawer, SideNavItems, SideNavLink } from "./shell.js";
import { SideNavStateScript } from "./side-nav-state.js";
import { Tile } from "./tile.js";

function Links() {
  return (
    <>
      <SideNavItems>
        <SideNavLink href="#painel" active icon={<LayoutDashboard />} label="Painel">Painel</SideNavLink>
        <SideNavLink href="#projetos" icon={<FolderOpen />} label="Projetos">Projetos</SideNavLink>
        <SideNavLink href="#equipa" icon={<Users />} label="Equipa">Equipa</SideNavLink>
      </SideNavItems>
      <SideNavItems className="mt-auto">
        <SideNavDivider />
        <SideNavLink href="#definicoes" icon={<Settings />} label="Definições">Definições</SideNavLink>
      </SideNavItems>
    </>
  );
}

const meta = {
  title: "Navigation/Shell",
  component: ShellHeader,
  subcomponents: { HeaderName, HeaderSearch, HeaderActions, HeaderGlobalAction, SideNav, SideNavLink, SideNavDrawer } as never,
  parameters: { controls: { disable: true }, layout: "fullscreen", docs: { story: { inline: false, height: "420px" } } },
} satisfies Meta<typeof ShellHeader>;
export default meta;

/**
 * Header, side navigation and content. Below `lg` the side navigation becomes a drawer. The rail's state
 * is kept in the browser: put `SideNavStateScript` before the navigation so it never flickers on load.
 */
export const Application: StoryObj<typeof meta> = {
  render: () => (
    <div className="min-h-[420px]">
      <SideNavStateScript />
      <ShellHeader>
        <SideNavDrawer><nav aria-label="Principal (móvel)" className="flex flex-1 flex-col"><Links /></nav></SideNavDrawer>
        <HeaderName href="#inicio">Produto</HeaderName>
        <form role="search" className="hidden max-w-xl flex-1 sm:flex"><HeaderSearch name="q" label="Pesquisar" placeholder="Pesquisar" icon={<Search />} /></form>
        <HeaderActions><HeaderGlobalAction aria-label="Notificações, 3 por ler" badge><Bell aria-hidden="true" /></HeaderGlobalAction></HeaderActions>
      </ShellHeader>
      <SideNav collapsible><nav aria-label="Principal" className="flex flex-1 flex-col"><Links /></nav></SideNav>
      <main className="p-6 transition-[padding] lg:pl-[17.5rem] lg:in-data-[side-nav=collapsed]:pl-[4.5rem]"><Tile title="Painel">Conteúdo da página.</Tile></main>
    </div>
  ),
};
