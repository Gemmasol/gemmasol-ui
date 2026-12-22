/**
 * Carbon colours as plain values, for the few places that cannot read a CSS variable: the browser's
 * `themeColor` and generated images such as the sign-in QR code. Everything else uses the tokens in
 * `tokens.css`; `colors.test.ts` keeps these equal to them.
 */
export const carbonColors = {
  /** --cds-interactive (blue 60) */
  interactive: "#0f62fe",
  /** --cds-color-gray-100: Carbon's darkest grey, for dark marks on white */
  gray100: "#161616",
  /** --cds-color-white */
  white: "#ffffff",
} as const
