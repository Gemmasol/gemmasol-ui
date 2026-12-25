import type { Meta, StoryObj } from "@storybook/react-vite";
import { CalendarCheck, CreditCard, FileText, ShieldCheck } from "lucide-react";

import { Button } from "../components/button.js";
import { StatTile } from "../components/charts.js";
import { Tag } from "../components/tag.js";
import { GradientTile, Tile } from "../components/tile.js";
import { formatCve } from "../lib/format.js";
import { Placeholder } from "../testing/placeholder.js";
import { CardRow } from "./card-row.js";
import { BentoGrid, CardGrid, FeatureCard, MediaCard, PersonCard, PricingCard, SplitImageCard, SplitImageCardSkeleton, TestimonialCard } from "./cards.js";

const meta = { parameters: { controls: { disable: true } }, title: "Templates/Cards", component: FeatureCard, subcomponents: { MediaCard, PersonCard, TestimonialCard, PricingCard, SplitImageCard, SplitImageCardSkeleton, CardGrid, BentoGrid, CardRow } as never, args: { title: "Marcações online" } } satisfies Meta<typeof FeatureCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** With `href` the whole card is one link. */
export const Features: Story = {
  render: () => (
    <CardGrid>
      <FeatureCard icon={<CalendarCheck />} title="Marcações online" description="Os clientes escolhem o dia e a hora, sem telefonar." href="#marcacoes" />
      <FeatureCard icon={<FileText />} title="Documentos em ordem" description="Contratos e faturas num só lugar, fáceis de encontrar." href="#documentos" />
      <FeatureCard icon={<ShieldCheck />} title="Acesso controlado" description="Cada pessoa vê apenas o que precisa para o seu trabalho." />
    </CardGrid>
  ),
};

/** For articles, projects, products and places. */
export const Media: Story = {
  render: () => (
    <CardGrid>
      <MediaCard media={<Placeholder />} title="Como preparar uma mudança de escritório" description="Uma lista simples para não parar o trabalho." href="#artigo-1"><Tag type="blue">Guia</Tag>12 dez. 2026</MediaCard>
      <MediaCard media={<Placeholder hue="teal" />} title="Requalificação da marginal" description="Projeto e acompanhamento da obra." href="#projeto-1"><Tag type="teal">Projeto</Tag></MediaCard>
      <MediaCard media={<Placeholder hue="purple" />} title="Cadeira de escritório" description="Apoio lombar regulável." href="#produto-1"><span className="text-base font-semibold text-[var(--gds-text-primary)]">{formatCve(18500)}</span></MediaCard>
    </CardGrid>
  ),
};

export const MediaFeatured: Story = { render: () => <MediaCard orientation="horizontal" media={<Placeholder />} title="Cinco hábitos de equipas que entregam a tempo" description="O que aprendemos em dez anos de projetos." href="#destaque">12 dez. 2026 · 6 min de leitura</MediaCard> };

/** Text and image each take half of the card on wider screens. */
export const SplitImage: Story = { render: () => <SplitImageCard label="Crédito" icon={<CreditCard />} title="Conheça os nossos créditos" description="Encontre tudo o que precisa sobre crédito em um único lugar no app." media={<Placeholder hue="teal" />} href="#creditos" /> };

/** Show while the card's text and image are loading. */
export const SplitImageLoading: Story = { render: () => <SplitImageCardSkeleton /> };

export const Pricing: Story = {
  render: () => (
    <CardGrid>
      <PricingCard name="Base" description="Para começar sozinho." price={formatCve(2900)} period="por mês + IVA" features={["1 utilizador", "Apoio por e-mail", { text: "Relatórios", included: false }]} action={<Button variant="tertiary">Escolher Base</Button>} />
      <PricingCard highlighted name="Equipa" description="Para trabalhar em conjunto." price={formatCve(5900)} period="por mês + IVA" features={["Até 10 utilizadores", "Apoio por telefone", "Relatórios"]} action={<Button>Escolher Equipa</Button>} />
      <PricingCard name="Empresa" description="Para várias equipas." price="Sob consulta" features={["Utilizadores ilimitados", "Gestor dedicado", "Relatórios à medida"]} action={<Button variant="tertiary">Falar connosco</Button>} />
    </CardGrid>
  ),
};

/** Without a photo, the initials. */
export const People: Story = { render: () => <CardGrid columns={4}><PersonCard name="Ana Fortes" role="Direção" photo={<Placeholder hue="gray" />} /><PersonCard name="João Brito" role="Projetos" /><PersonCard name="Ilda Mendes" role="Apoio ao cliente" /><PersonCard name="Rui Tavares" role="Engenharia" /></CardGrid> };

/** Texts of example: publish only real words, with permission. */
export const Testimonials: Story = {
  render: () => <CardGrid columns={2}><TestimonialCard name="Nome do cliente" role="Cargo, Empresa">«Uma frase curta e concreta sobre o que mudou no trabalho.»</TestimonialCard><TestimonialCard name="Nome da cliente" role="Cargo, Empresa">«Outra frase, com um resultado que se possa confirmar.»</TestimonialCard></CardGrid>,
};

/** `StatTile` in the same grid. Only true figures. */
export const Figures: Story = { render: () => <CardGrid><StatTile label="Projetos entregues" value="120" hint="Desde 2016" /><StatTile label="Ilhas com clientes" value="7" hint="Em dezembro de 2026" /><StatTile label="Tempo de resposta" value="24 h" hint="Em dias úteis" /></CardGrid> };

/** `Tile`s of different sizes, sized with `className`, and one `GradientTile`. */
export const Bento: Story = {
  render: () => (
    <BentoGrid>
      <Tile as="h3" title="Tudo num só lugar" description="Agenda, documentos e pagamentos, sem mudar de ferramenta." className="p-6 md:col-span-2"><div className="h-40 overflow-hidden [&>svg]:size-full"><Placeholder /></div></Tile>
      <GradientTile as="h3" title="Pronto em um dia" description="Tratamos nós da configuração." className="p-6 sm:p-6 lg:row-span-2" />
      <Tile as="h3" title="No telemóvel" description="Funciona no navegador, sem instalar nada." className="p-6" />
      <Tile as="h3" title="Em português" description="Textos e apoio na sua língua." className="p-6" />
    </BentoGrid>
  ),
};

/** For more cards than fit. It never moves by itself. */
export const Row: Story = {
  render: () => <CardRow label="Projetos recentes">{(["blue", "teal", "purple", "gray", "blue", "teal"] as const).map((hue, index) => <MediaCard key={index} media={<Placeholder hue={hue} />} title={`Projeto ${index + 1}`} description="Uma linha sobre o projeto." href={`#projeto-${index + 1}`} />)}</CardRow>,
};
