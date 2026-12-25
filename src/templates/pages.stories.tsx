import type { Meta, StoryObj } from "@storybook/react-vite";
import { Building2, Hammer, Mail, MapPin, Paintbrush, Phone } from "lucide-react";

import { Button } from "../components/button.js";
import { StatTile } from "../components/charts.js";
import { Checkbox } from "../components/choice.js";
import { Field, TextAreaField, TextField } from "../components/field.js";
import { MegaNavigation } from "../components/mega-navigation.js";
import { InlineNotification } from "../components/notification.js";
import { Pagination } from "../components/pagination.js";
import { StepList } from "../components/progress.js";
import { Select } from "../components/select.js";
import { Tag } from "../components/tag.js";
import { GradientTile, Tile } from "../components/tile.js";
import { Placeholder } from "../testing/placeholder.js";
import { Breadcrumbs } from "./breadcrumbs.js";
import { CardGrid, FeatureCard, MediaCard, TestimonialCard } from "./cards.js";
import { ContactDetails } from "./contact-details.js";
import { Faq } from "./faq.js";
import { Hero } from "./hero.js";
import { LinkList } from "./link-list.js";
import { Section, SectionHeading } from "./section.js";
import { SiteFooter } from "./site-footer.js";

/** Whole pages made only of the components and templates, to copy and fill in. */
const meta = { title: "Templates/Pages", parameters: { controls: { disable: true }, layout: "fullscreen", docs: { story: { inline: false, height: "720px" } } } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Page({ current, children }: { current?: string; children: React.ReactNode }) {
  return (
    <>
      <MegaNavigation variant="light" brand="Empresa" brandHref="#inicio" containerClassName="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" action={{ label: "Pedir proposta", href: "#contacto" }} items={["Serviços", "Artigos", "Contacto"].map((label) => ({ label, href: `#${label}`, current: label === current }))} />
      <main>{children}</main>
      <SiteFooter brand="Empresa" description="Projeto, construção e remodelação." legal="© 2026 Empresa, Lda." legalLinks={[{ label: "Privacidade", href: "#privacidade" }]} columns={[{ title: "Serviços", links: [{ label: "Construção", href: "#construcao" }, { label: "Remodelação", href: "#remodelacao" }] }, { title: "Empresa", links: [{ label: "Artigos", href: "#artigos" }, { label: "Contacto", href: "#contacto" }] }]} />
    </>
  );
}

export const Home: Story = {
  render: () => (
    <Page>
      <InlineNotification title="Fechados de 24 de dezembro a 2 de janeiro." />
      <Hero title="Obras bem feitas, do projeto à entrega." description="Acompanhamos cada fase, com prazos claros e uma só pessoa de contacto." points={["Orçamento em 5 dias", "Garantia escrita"]} media={<Placeholder />} actions={<><Button asChild size="lg"><a href="#contacto">Pedir proposta</a></Button><Button asChild size="lg" variant="tertiary"><a href="#servicos">Ver serviços</a></Button></>} />
      <Section id="servicos" title="O que fazemos" description="Três serviços, uma só equipa.">
        <CardGrid>
          <FeatureCard icon={<Building2 />} title="Construção" description="Casas e edifícios pequenos, com projeto incluído." href="#construcao" />
          <FeatureCard icon={<Hammer />} title="Remodelação" description="Cozinhas, casas de banho e espaços comerciais." href="#remodelacao" />
          <FeatureCard icon={<Paintbrush />} title="Manutenção" description="Pinturas, reparações e contratos anuais." href="#manutencao" />
        </CardGrid>
      </Section>
      <Section tone="layer" title="Como funciona"><StepList steps={[{ title: "Visita", description: "Vemos o espaço consigo." }, { title: "Orçamento", description: "Recebe custos e datas por escrito." }, { title: "Obra", description: "Acompanha o progresso todas as semanas." }]} /></Section>
      <Section title="Em números"><CardGrid><StatTile label="Obras entregues" value="120" hint="Desde 2016" /><StatTile label="Pessoas na equipa" value="34" hint="Em dezembro de 2026" /><StatTile label="Garantia" value="2 anos" hint="Por escrito" /></CardGrid></Section>
      <Section tone="layer" aria-label="Clientes"><CardGrid columns={2}><TestimonialCard name="Nome do cliente" role="Cargo, Empresa">«Uma frase curta e concreta.»</TestimonialCard><TestimonialCard name="Nome da cliente" role="Cargo, Empresa">«Outra frase, com um resultado.»</TestimonialCard></CardGrid></Section>
      <Section title="Perguntas frequentes"><Faq items={[{ question: "Quanto demora um orçamento?", answer: "Cinco dias úteis depois da visita." }, { question: "Que garantia dão?", answer: "Dois anos, por escrito." }]} /></Section>
      <Section aria-label="Começar" className="pt-0 sm:pt-0"><GradientTile align="center" title="Vamos ver o seu espaço?" description="A visita não tem custos." actions={<Button asChild size="lg" variant="inverse"><a href="#contacto">Marcar visita</a></Button>} /></Section>
    </Page>
  ),
};

/** A public service's directory: the page's title, then where to go. */
export const Directory: Story = {
  render: () => (
    <Page current="Serviços">
      <Section tone="layer" aria-label="Atividade">
        <div className="max-w-3xl">
          <Breadcrumbs items={[{ label: "Início", href: "#inicio" }, { label: "Atividade" }]} />
          <SectionHeading as="h1" title="Atividade do município" description="Saiba o que a câmara está a fazer." className="mt-6 mb-6" />
          <LinkList as="h2" items={[{ title: "Serviços municipais", description: "Departamentos, gabinetes e contactos.", href: "#servicos" }, { title: "Notícias", description: "Notícias, comunicados e avisos.", href: "#noticias" }, { title: "Regulamentos", description: "Regulamentos, posturas e taxas.", href: "#regulamentos" }]} />
        </div>
      </Section>
    </Page>
  ),
};

export const Articles: Story = {
  render: () => (
    <Page current="Artigos">
      <Section aria-label="Artigos">
        <Breadcrumbs items={[{ label: "Início", href: "#inicio" }, { label: "Artigos" }]} />
        <SectionHeading as="h1" title="Artigos" description="Guias práticos para quem vai construir ou remodelar." className="mt-6 mb-10" />
        <MediaCard as="h2" orientation="horizontal" media={<Placeholder />} title="O que perguntar antes de assinar um orçamento" description="Sete pontos que evitam surpresas." href="#artigo-0"><Tag type="blue">Guia</Tag>12 dez. 2026</MediaCard>
        <CardGrid className="mt-4 mb-10">{(["teal", "purple", "gray"] as const).map((hue, index) => <MediaCard key={hue} as="h2" media={<Placeholder hue={hue} />} title={["Escolher a tinta certa", "Preparar a época das chuvas", "Cozinhas pequenas"][index]} description="Uma linha sobre o artigo." href={`#artigo-${index + 1}`}><Tag>Dicas</Tag>dez. 2026</MediaCard>)}</CardGrid>
        <Pagination page={1} pageCount={4} total={38} noun={["artigo", "artigos"]} nextHref="#pagina-2" />
      </Section>
    </Page>
  ),
};

export const Contact: Story = {
  render: () => (
    <Page current="Contacto">
      <Section aria-label="Contacto">
        <SectionHeading as="h1" title="Fale connosco" description="Respondemos em um dia útil." />
        <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <Tile className="p-6">
            <form className="grid gap-6 sm:grid-cols-2">
              <TextField id="nome" label="Nome" autoComplete="name" required />
              <TextField id="email" label="E-mail" type="email" autoComplete="email" required />
              <Field id="assunto" label="Assunto" className="sm:col-span-2"><Select id="assunto" name="assunto" options={[{ value: "obra", label: "Construção" }, { value: "remodelacao", label: "Remodelação" }, { value: "outro", label: "Outro" }]} /></Field>
              <TextAreaField id="mensagem" label="Mensagem" rows={5} required className="sm:col-span-2" />
              <Checkbox id="privacidade" name="privacidade" required label="Li e aceito a política de privacidade." className="sm:col-span-2" />
              <Button type="submit" size="lg" className="sm:col-span-2 sm:justify-self-start">Enviar mensagem</Button>
            </form>
          </Tile>
          <ContactDetails className="content-start" items={[{ icon: <MapPin />, label: "Morada", value: "Rua do Exemplo, 10, Praia" }, { icon: <Phone />, label: "Telefone", value: "000 00 00", href: "tel:+2380000000" }, { icon: <Mail />, label: "E-mail", value: "geral@example.com", href: "mailto:geral@example.com" }]} />
        </div>
      </Section>
    </Page>
  ),
};
