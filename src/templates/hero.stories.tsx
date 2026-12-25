import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../components/button.js";
import { Placeholder } from "../testing/placeholder.js";
import { HeroSlider } from "./hero-slider.js";
import { Hero } from "./hero.js";

const actions = <><Button asChild size="lg"><a href="#contacto">Pedir proposta</a></Button><Button asChild size="lg" variant="tertiary"><a href="#servicos">Ver serviços</a></Button></>;
const inverseActions = <><Button asChild size="lg" variant="inverse"><a href="#contacto">Pedir proposta</a></Button><Button asChild size="lg" variant="inverse-tertiary"><a href="#servicos">Ver serviços</a></Button></>;

const meta = {
  title: "Templates/Hero",
  component: Hero,
  subcomponents: { HeroSlider } as never,
  parameters: { layout: "fullscreen" },
  args: { title: "Obras bem feitas, do projeto à entrega.", description: "Acompanhamos cada fase, com prazos claros e uma só pessoa de contacto.", actions, points: ["Orçamento em 5 dias", "Equipa própria", "Garantia escrita"] },
  argTypes: { tone: { control: "inline-radio", options: ["page", "layer", "blue", "dark"] }, align: { control: "inline-radio", options: ["start", "center"] }, actions: { control: false }, media: { control: false }, backdrop: { control: false } },
} satisfies Meta<typeof Hero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithMedia: Story = { args: { media: <Placeholder /> } };
export const Centred: Story = { args: { align: "center", tone: "page" } };
export const Blue: Story = { args: { tone: "blue", actions: inverseActions } };
/** The image is darkened, so the text reads over any picture. */
export const WithBackdrop: Story = { args: { backdrop: <Placeholder />, actions: inverseActions } };
/** The text at the foot, over an image of the full width. */
export const Immersive: Story = { args: { immersive: true, backdrop: <Placeholder hue="teal" />, actions: inverseActions } };

const more = <Button asChild size="lg" variant="inverse"><a href="#servicos">Saber mais</a></Button>;
const slides = [
  { title: "Obras bem feitas", description: "Do projeto à entrega, com prazos claros e uma só pessoa de contacto.", backdrop: <Placeholder />, actions: more },
  { title: "Remodelar sem parar", label: "Remodelar sem parar o negócio", description: "Trabalhamos por fases e fora do seu horário.", backdrop: <Placeholder hue="teal" />, actions: more },
  { title: "Manutenção anual", description: "Uma visita por trimestre e resposta em 24 horas.", backdrop: <Placeholder hue="purple" />, actions: more },
  { title: "Equipa em todas as ilhas", tone: "blue" as const, description: "Sem imagem: o fundo é azul.", actions: more },
];

/** Each progress fills with the time and goes to its slide when pressed. Below `md`, only the lines. */
export const Slides: Story = { parameters: { controls: { disable: true } }, render: () => <HeroSlider label="Destaques" slides={slides} /> };
/** `interval={0}`: only the visitor moves them. */
export const SlidesManual: Story = { parameters: { controls: { disable: true } }, render: () => <HeroSlider label="Destaques" slides={slides} interval={0} /> };
