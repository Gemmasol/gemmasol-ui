import * as React from "react"
import { cn } from "cn"
import { ChevronDown } from "lucide-react"

type FaqItem = { question: string; answer: React.ReactNode }

/**
 * Questions that open in place, on the browser's own `<details>`: they work without JavaScript and the
 * browser's search finds and opens them. With `single`, opening one closes the others.
 */
function Faq({ items, single = false, as: Heading = "h3", className }: { items: readonly FaqItem[]; single?: boolean; as?: "h2" | "h3"; className?: string }) {
  const name = React.useId()
  return (
    <div data-slot="site-faq" className={cn("border-t border-[var(--gds-border-subtle-01)] bg-[var(--gds-layer-01)] text-[var(--gds-text-primary)]", className)}>
      {items.map((item) => (
        <details key={item.question} name={single ? name : undefined} className="group border-b border-[var(--gds-border-subtle-01)]">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 outline-none hover:bg-[var(--gds-layer-hover-01)] focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus)] [&::-webkit-details-marker]:hidden">
            <Heading className="text-base leading-6 font-semibold">{item.question}</Heading>
            <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform duration-[var(--gds-duration-fast-02)] group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <div className="max-w-3xl px-4 pb-6 text-sm leading-6 text-[var(--gds-text-secondary)]">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}

export { Faq }
export type { FaqItem }
