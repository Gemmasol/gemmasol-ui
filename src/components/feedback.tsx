"use client"

import * as React from "react"
import { cn } from "cn"
import { Tooltip as TooltipPrimitive } from "radix-ui"

/**
 * Carbon tooltip, skeleton and loading. The tooltip is Carbon's inverse surface;
 * skeletons are Carbon's placeholder fill with its shimmer (still under `prefers-reduced-motion`);
 * loading is Carbon's spinning ring, always with a text for screen readers.
 */

function Tooltip({ label, children, side = "top" }: { label: React.ReactNode; children: React.ReactElement; side?: "top" | "right" | "bottom" | "left" }) {
  return (
    <TooltipPrimitive.Provider delayDuration={300}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={6}
            data-slot="carbon-tooltip"
            className="z-50 max-w-72 bg-[var(--gds-background-inverse)] px-4 py-2 text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)] text-[var(--gds-text-inverse)] shadow-[0_2px_6px_var(--gds-shadow)]"
          >
            {label}
            <TooltipPrimitive.Arrow className="fill-[var(--gds-background-inverse)]" />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="carbon-skeleton"
      className={cn("relative overflow-hidden bg-[var(--gds-skeleton-background)] motion-safe:animate-pulse", className)}
      {...props}
    />
  )
}

function Loading({ label = "A carregar…", showLabel = false, className }: { label?: string; showLabel?: boolean; className?: string }) {
  return (
    <span role="status" data-slot="carbon-loading" className={cn("inline-flex items-center gap-2 text-[length:var(--gds-body-compact-01-font-size)] text-[var(--gds-text-secondary)]", className)}>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 motion-safe:animate-spin">
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="var(--gds-layer-accent-01)" strokeWidth="2" />
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="var(--gds-interactive)" strokeWidth="2" strokeDasharray="40.84" strokeDashoffset="30" strokeLinecap="butt" />
      </svg>
      <span className={showLabel ? undefined : "sr-only"}>{label}</span>
    </span>
  )
}

export { Loading, Skeleton, Tooltip }
