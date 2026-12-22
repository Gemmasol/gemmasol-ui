import * as React from "react"
import { cn } from "cn"

type LogoCloudItem = { name: string; /** The logo, with an empty `alt`: `name` is read. Without it, the name is shown. */ logo?: React.ReactNode }

/** Clients, partners or integrations. The title says which of them they are. */
function LogoCloud({ title, items, className }: { title: string; items: readonly LogoCloudItem[]; className?: string }) {
  const id = React.useId()
  return (
    <div data-slot="site-logo-cloud" className={className}>
      <p id={id} className="text-center text-sm">{title}</p>
      <ul aria-labelledby={id} className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
        {items.map((item) => (
          <li key={item.name} className="flex h-8 items-center [&_img]:h-full [&_img]:w-auto [&_svg]:h-full [&_svg]:w-auto">
            {item.logo}
            <span className={cn(item.logo ? "sr-only" : "text-xl font-semibold tracking-tight")}>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { LogoCloud }
export type { LogoCloudItem }
