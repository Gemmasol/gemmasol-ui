import type { Meta, StoryObj } from "@storybook/react-vite";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "../components/button.js";
import { Placeholder } from "../testing/placeholder.js";
import { Breadcrumbs } from "./breadcrumbs.js";
import { ContactDetails } from "./contact-details.js";
import { Faq } from "./faq.js";
import { LinkList } from "./link-list.js";
import { LogoCloud } from "./logo-cloud.js";
import { MediaText } from "./media-text.js";
import { NewsletterForm } from "./newsletter-form.js";
import { Section, SectionHeading } from "./section.js";
import { SiteFooter } from "./site-footer.js";

const meta = {
  title: "Templates/Sections",
  component: Section,
  subcomponents: { MediaText, LinkList, Faq, LogoCloud, NewsletterForm, ContactDetails, Breadcrumbs, SiteFooter } as never,
  parameters: { layout: "fullscreen" },
  args: { title: "O que fazemos", description: "Três serviços, uma só equipa.", actions: <Button variant="tertiary">Ver todos</Button>, children: "Conteúdo da secção.", tone: "page" },
  argTypes: { tone: { control: "inline-radio", options: ["page", "layer", "blue", "dark"] }, align: { control: "inline-radio", options: ["start", "center"] }, actions: { control: false } },
} satisfies Meta<typeof Section>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Every template goes inside a `Section`: it gives the background, the rhythm and the heading. */
export const Default: Story = {};

export const ImageAndText: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Section tone="layer" aria-label="Como trabalhamos">
      <div className="grid gap-20">
        <MediaText media={<Placeholder />} title="Um plano antes de começar" description="Visitamos o espaço e entregamos um plano com custos e datas." points={["Visita sem custos", "Plano por escrito", "Sem trabalhos por surpresa"]} actions={<Button variant="tertiary">Marcar visita</Button>} />
        <MediaText mediaSide="start" media={<Placeholder hue="teal" />} title="Sempre a par do que acontece" description="Enviamos fotografias e o ponto da situação todas as semanas." />
      </div>
    </Section>
  ),
};

/** Where to go next: a site's services, subjects or departments. */
export const Directory: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Section tone="layer" aria-label="Serviços">
      <SectionHeading title="Serviços" description="Encontre o que precisa de tratar." />
      <LinkList className="mt-6" items={[{ title: "Documentos", description: "Pedir, renovar e levantar.", href: "#documentos" }, { title: "Saúde", description: "Marcações, centros de saúde e vacinas.", href: "#saude" }, { title: "Empresas", description: "Registo, licenças e impostos.", href: "#empresas" }]} />
    </Section>
  ),
};

/** Works without JavaScript. */
export const Questions: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Section title="Perguntas frequentes"><Faq items={[{ question: "Quanto tempo demora um orçamento?", answer: "Cinco dias úteis depois da visita." }, { question: "Trabalham em todas as ilhas?", answer: "Sim. A deslocação está incluída no orçamento." }, { question: "Que garantia dão?", answer: "Dois anos, por escrito." }]} /></Section>,
};

export const Logos: Story = { parameters: { controls: { disable: true } }, render: () => <Section tone="layer" aria-label="Clientes"><LogoCloud title="Empresas que trabalham connosco" items={[{ name: "Empresa Um" }, { name: "Empresa Dois" }, { name: "Empresa Três" }, { name: "Empresa Quatro" }]} /></Section> };

export const Newsletter: Story = { parameters: { controls: { disable: true } }, render: () => <Section tone="layer" title="Novidades uma vez por mês"><NewsletterForm hint="Um e-mail por mês. Pode sair quando quiser." /></Section> };

export const Contact: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Section title="Fale connosco">
      <ContactDetails className="sm:grid-cols-2 lg:grid-cols-4" items={[{ icon: <MapPin />, label: "Morada", value: "Rua do Exemplo, 10, Praia" }, { icon: <Phone />, label: "Telefone", value: "000 00 00", href: "tel:+2380000000" }, { icon: <Mail />, label: "E-mail", value: "geral@example.com", href: "mailto:geral@example.com" }, { icon: <Clock />, label: "Horário", value: "Segunda a sexta, 08:00 – 17:00" }]} />
    </Section>
  ),
};

export const Path: Story = { name: "Breadcrumbs", parameters: { controls: { disable: true }, layout: "padded" }, render: () => <Breadcrumbs items={[{ label: "Início", href: "#inicio" }, { label: "Serviços", href: "#servicos" }, { label: "Remodelação" }]} /> };

export const Footer: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SiteFooter
      brand="Empresa"
      description="Projeto, construção e remodelação."
      columns={[{ title: "Serviços", links: [{ label: "Construção", href: "#c" }, { label: "Remodelação", href: "#r" }] }, { title: "Empresa", links: [{ label: "Sobre nós", href: "#s" }, { label: "Contacto", href: "#k" }] }]}
      legal="© 2026 Empresa, Lda."
      legalLinks={[{ label: "Privacidade", href: "#p" }, { label: "Termos", href: "#t" }]}
    >
      <Button asChild variant="inverse"><a href="#contacto">Pedir proposta</a></Button>
    </SiteFooter>
  ),
};
