"use client"

import * as React from "react"

import { Button, type ButtonProps } from "./button.js"
import { Tooltip } from "./feedback.js"

const sizes = { sm: "icon-sm", md: "icon-md", lg: "icon-lg" } as const

type IconButtonProps = Omit<ButtonProps, "aria-label" | "loadingText" | "size" | "title"> & {
  /** What the button does ("Alterar"): its accessible name and its tooltip. */
  label: string
  size?: keyof typeof sizes
  /** Where the tooltip opens. */
  side?: React.ComponentProps<typeof Tooltip>["side"]
}

/** A square button with only an icon, always named: the label shows as a tooltip on hover and focus. */
function IconButton({ label, size = "md", side, variant = "ghost", ...props }: IconButtonProps) {
  return (
    <Tooltip label={label} side={side}>
      <Button variant={variant} size={sizes[size]} aria-label={label} {...props} />
    </Tooltip>
  )
}

export { IconButton }
export type { IconButtonProps }
