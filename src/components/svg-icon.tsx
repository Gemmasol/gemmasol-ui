"use client"

import * as React from "react"
import { cn } from "cn"

import { svgIconLoaders, svgIconTones, type SvgIconName } from "../icons/generated/registry.js"

type SvgIconProps = Omit<React.SVGProps<SVGSVGElement>, "children" | "role" | "aria-label" | "aria-hidden"> & {
  /** The filename in `src/icons/svg`, without `.svg`. */
  name: SvgIconName
  size?: number | string
  /** Accessible name; omit when the surrounding text already explains the icon. */
  label?: string
  primaryTone?: string
  /** Applies when the source SVG contains a `data-tone="secondary"` path. */
  secondaryTone?: string
}

type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>
const lazyIcons = Object.fromEntries(
  Object.entries(svgIconLoaders).map(([name, load]) => [name, React.lazy(load as () => Promise<{ default: IconComponent }>)]),
) as Record<SvgIconName, React.LazyExoticComponent<IconComponent>>

function svgIconHasSecondaryTone(name: SvgIconName): boolean {
  return svgIconTones[name]
}

/** Loads a local SVG by filename; paths marked as secondary accept a second colour. */
function SvgIcon({ name, size = 24, label, primaryTone, secondaryTone, className, style, ...props }: SvgIconProps) {
  const Icon = lazyIcons[name]
  if (!Icon) throw new Error(`Unknown SVG icon: ${name}`)
  const iconStyle = {
    ...style,
    "--gds-svg-primary": primaryTone ?? "currentColor",
    "--gds-svg-secondary": secondaryTone ?? "var(--gds-icon-interactive)",
  } as React.CSSProperties

  return (
    <React.Suspense fallback={<span role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cn("inline-block shrink-0", className)} style={{ width: size, height: size }} />}>
      <Icon
        {...props}
        data-slot="gds-svg-icon"
        data-secondary-tone={svgIconTones[name] ? "true" : undefined}
        width={size}
        height={size}
        className={cn("inline-block shrink-0", className)}
        style={iconStyle}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      />
    </React.Suspense>
  )
}

export { SvgIcon, svgIconHasSecondaryTone }
export type { SvgIconName, SvgIconProps }
