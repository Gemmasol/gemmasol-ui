import * as React from "react"
import { cn } from "cn"

/** Carbon list surface for agenda rows and grouped queues: white layer, subtle dividers, no radius. */
function RecordList({ children, ordered = false, className }: { children: React.ReactNode; ordered?: boolean; className?: string }) {
  const Component = ordered ? "ol" : "ul"
  return <Component className={cn("divide-y divide-[var(--cds-border-subtle-01)] bg-[var(--cds-layer-01)]", className)}>{children}</Component>
}

export { RecordList }
