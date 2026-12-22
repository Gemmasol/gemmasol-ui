import * as React from "react"
import { cn } from "cn"

import { Button } from "../components/button.js"

type ContactDetail = {
  icon?: React.ReactNode
  label: string
  value: React.ReactNode
  /** `mailto:`, `tel:` or a map. */
  href?: string
}

/** How to reach the business: address, telephone, e-mail, opening hours. */
function ContactDetails({ items, className, ...props }: Omit<React.ComponentProps<"dl">, "children"> & { items: readonly ContactDetail[] }) {
  return (
    <dl data-slot="site-contact-details" className={cn("grid gap-6 text-sm", className)} {...props}>
      {items.map((item) => (
        <div key={item.label} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3">
          <dt className="col-span-2 grid grid-cols-subgrid items-center font-semibold"><span aria-hidden="true" className="text-[var(--cds-interactive)] [&_svg]:size-5">{item.icon}</span>{item.label}</dt>
          <dd className="col-start-2 mt-1 leading-6">{item.href ? <Button asChild variant="link" className="whitespace-normal underline"><a href={item.href}>{item.value}</a></Button> : item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export { ContactDetails }
export type { ContactDetail }
