/**
 * The colours of the financial charts, fixed per entity and validated for colour-blind
 * separation on the white tile (dataviz validator, 2026-11-23): entries purple 70, exits cyan 50,
 * balance magenta 70. The year before sits beside this year in its own
 * chart per measure: entries purple 70 against purple 40, exits cyan 50 against cyan 70 (each pair
 * passes the validator on the light tile; the app has no dark theme). A plain module (no "use client"),
 * so Server Components can pass them as props.
 */
const chartColours = {
  entries: "var(--cds-color-purple-70)",
  exits: "var(--cds-color-cyan-50)",
  balance: "var(--cds-color-magenta-70)",
  previousEntries: "var(--cds-color-purple-40)",
  previousExits: "var(--cds-color-cyan-70)",
} as const

export { chartColours }
