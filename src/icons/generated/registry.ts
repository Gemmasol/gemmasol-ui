// Generated from src/icons/svg. Edit the SVG files instead.
export const svgIconLoaders = {
  "calendar-duotone": () => import("./calendar-duotone.js"),
  "calendar": () => import("./calendar.js"),
  "credit-card-duotone": () => import("./credit-card-duotone.js"),
  "credit-card": () => import("./credit-card.js"),
  "document-duotone": () => import("./document-duotone.js"),
  "document": () => import("./document.js"),
  "shield-duotone": () => import("./shield-duotone.js"),
  "shield": () => import("./shield.js"),
} as const

export const svgIconTones = {
  "calendar-duotone": true,
  "calendar": false,
  "credit-card-duotone": true,
  "credit-card": false,
  "document-duotone": true,
  "document": false,
  "shield-duotone": true,
  "shield": false,
} as const

export type SvgIconName = keyof typeof svgIconLoaders
