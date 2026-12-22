import type { Meta, StoryObj } from "@storybook/react-vite";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./structure.js";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  subcomponents: { TabsList, TabsTrigger, TabsContent } as never,
  args: { defaultValue: "resumo" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Projeto">
        <TabsTrigger value="resumo">Resumo</TabsTrigger>
        <TabsTrigger value="atividade">Atividade</TabsTrigger>
        <TabsTrigger value="ficheiros">Ficheiros</TabsTrigger>
        <TabsTrigger value="arquivo" disabled>Arquivo</TabsTrigger>
      </TabsList>
      <TabsContent value="resumo">Estado geral do projeto.</TabsContent>
      <TabsContent value="atividade">Últimas alterações.</TabsContent>
      <TabsContent value="ficheiros">Documentos partilhados.</TabsContent>
    </Tabs>
  ),
} satisfies Meta<typeof Tabs>;
export default meta;

export const Line: StoryObj<typeof meta> = {};
