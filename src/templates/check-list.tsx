import * as React from "react"
import { cn } from "cn"
import { Check, Minus } from "lucide-react"

type CheckListItem = React.ReactNode | { text: React.ReactNode; included: boolean }

type CheckListProps = Omit<React.ComponentProps<"ul">, "children"> & {
  items: readonly CheckListItem[]
  /** On a blue or dark surface. */
  inverse?: boolean
}

const isEntry = (item: CheckListItem): item is { text: React.ReactNode; included: boolean } => typeof item === "object" && item !== null && "included" in item

/** Short points with a check. An item `{ text, included: false }` is shown, and read, as not included. */
function CheckList({ items, inverse = false, className, ...props }: CheckListProps) {
  return (
    <ul data-slot="site-check-list" className={cn("grid gap-3 text-sm leading-5", className)} {...props}>
      {items.map((item, index) => {
        const { text, included } = isEntry(item) ? item : { text: item, included: true }
        const Icon = included ? Check : Minus
        return (
          <li key={index} className={cn("flex items-start gap-2", !included && "text-[var(--gds-text-helper)]")}>
            <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", included && (inverse ? "text-[var(--gds-color-blue-40)]" : "text-[var(--gds-interactive)]"))} />
            <span>{!included && <span className="sr-only">Não incluído: </span>}{text}</span>
          </li>
        )
      })}
    </ul>
  )
}

export { CheckList }
export type { CheckListItem, CheckListProps }
