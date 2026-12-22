import * as React from "react"
import { cn } from "cn"

/** Compact GET form for list and queue filters, on a Carbon white layer. */
function FilterBar({ children, className, method = "get", ...props }: React.ComponentProps<"form">) {
  return (
    <form method={method} className={cn("flex flex-wrap items-end gap-4 bg-[var(--gds-layer-01)] p-4", className)} {...props}>
      {children}
    </form>
  )
}

export { FilterBar }
