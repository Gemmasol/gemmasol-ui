import * as React from "react"
import { cn } from "cn"

import { Button } from "../components/button.js"
import { TextField } from "../components/field.js"

type NewsletterFormProps = Omit<React.ComponentProps<"form">, "children"> & {
  label?: string
  submitText?: string
  /** What they will receive and how to stop it. */
  hint?: React.ReactNode
  error?: string
  loading?: boolean
}

/** One e-mail field and its button. It sends `email` to the form's `action`. Put it on a white section. */
function NewsletterForm({ label = "E-mail", submitText = "Subscrever", hint, error, loading = false, className, ...props }: NewsletterFormProps) {
  const id = React.useId()
  return (
    <form data-slot="site-newsletter-form" className={cn("flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:gap-0", className)} {...props}>
      <TextField id={id} name="email" type="email" autoComplete="email" label={label} hint={hint} error={error} required className="flex-1" />
      {/* In line with the field: under the 26 px of its label. */}
      <Button type="submit" loading={loading} className="sm:mt-[1.625rem]">{submitText}</Button>
    </form>
  )
}

export { NewsletterForm }
export type { NewsletterFormProps }
