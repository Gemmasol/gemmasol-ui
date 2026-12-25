import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight } from "lucide-react";

import { Button } from "./button.js";
import { Checkbox } from "./choice.js";
import { TextField } from "./field.js";
import { InlineNotification } from "./notification.js";

/**
 * A sign-in form made of the existing components; no module of its own. As in Carbon: one column, the submit
 * button fills it, with the text on the left and an arrow on the right; the other ways out are links or a quieter
 * button with the text on the left too.
 */
const meta = {
  parameters: { controls: { disable: true } },
  title: "Forms/Sign in",
  decorators: [(Story) => <div className="max-w-sm bg-[var(--gds-layer-01)] p-6 sm:p-8"><Story /></div>],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const heading = "text-[length:var(--gds-heading-04-font-size)] leading-[var(--gds-heading-04-line-height)] font-normal text-[var(--gds-text-primary)]";
const muted = "text-[length:var(--gds-body-compact-01-font-size)] text-[var(--gds-text-secondary)]";

function Heading() {
  return (
    <div className="grid gap-2">
      <h1 className={heading}>Iniciar sessão</h1>
      <p className={muted}>
        Ainda não tem conta? <Button variant="link" asChild><a href="#criar-conta">Criar conta</a></Button>
      </p>
    </div>
  );
}

function SignIn({ error, submitting = false }: { error?: string; submitting?: boolean }) {
  const [pending, setPending] = useState(submitting);
  return (
    <form
      aria-label="Iniciar sessão"
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        setPending(true);
      }}
    >
      <Heading />
      {error && <InlineNotification kind="error" title="Não foi possível entrar.">{error}</InlineNotification>}
      <TextField id="email" name="email" type="email" label="Email" autoComplete="username" required defaultValue={error ? "ines.lopes@exemplo.cv" : undefined} />
      <TextField id="senha" name="password" type="password" label="Palavra-passe" autoComplete="current-password" required />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Checkbox id="lembrar" name="remember" label="Manter sessão iniciada" />
        <Button variant="link" asChild><a href="#recuperar">Esqueceu a palavra-passe?</a></Button>
      </div>
      <Button type="submit" size="lg" icon={ArrowRight} loading={pending} loadingText="A entrar…" className="w-full">Entrar</Button>
    </form>
  );
}

/** Email and password together. The submit button is the only primary one. */
export const Default: Story = { render: () => <SignIn /> };

/** The error goes above the fields, and the email stays filled in. */
export const WithError: Story = { render: () => <SignIn error="O email ou a palavra-passe não estão certos." /> };

/** While it signs in: the spinner takes the arrow's place and the button cannot be pressed again. */
export const Submitting: Story = { render: () => <SignIn submitting /> };

function TwoSteps({ start = "email" }: { start?: "email" | "password" }) {
  const [step, setStep] = useState(start);
  const [email, setEmail] = useState(start === "password" ? "ines.lopes@exemplo.cv" : "");
  if (step === "email") {
    return (
      <form aria-label="Iniciar sessão" className="grid gap-6" onSubmit={(event) => { event.preventDefault(); setStep("password"); }}>
        <Heading />
        <TextField id="email-1" name="email" type="email" label="Email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
        <Button type="submit" size="lg" icon={ArrowRight} className="w-full">Continuar</Button>
      </form>
    );
  }
  return (
    <form aria-label="Iniciar sessão" className="grid gap-6" onSubmit={(event) => event.preventDefault()}>
      <Heading />
      <p className={muted}>
        A entrar como <span className="text-[var(--gds-text-primary)]">{email}</span>.{" "}
        <Button variant="link" type="button" onClick={() => setStep("email")}>Não é você?</Button>
      </p>
      <input type="hidden" name="email" value={email} />
      <TextField id="senha-2" name="password" type="password" label="Palavra-passe" autoComplete="current-password" required />
      <Button type="submit" size="lg" icon={ArrowRight} className="w-full">Entrar</Button>
    </form>
  );
}

/** Carbon's sign-in in two steps: the email first, then the password. Suits a sign-in that may send some people to another provider. */
export const TwoStepsEmail: Story = { name: "Two steps: email", render: () => <TwoSteps /> };
export const TwoStepsPassword: Story = { name: "Two steps: password", render: () => <TwoSteps start="password" /> };

/** A second way in: a quieter button, its text on the left like the primary's. */
export const WithAnotherWay: Story = {
  render: () => (
    <div className="grid gap-6">
      <SignIn />
      <div className="grid gap-3 border-t border-[var(--gds-border-subtle-01)] pt-6">
        <p className={muted}>Ou</p>
        <Button type="button" size="lg" variant="tertiary" className="w-full justify-start">Receber um código por SMS</Button>
      </div>
    </div>
  ),
};
