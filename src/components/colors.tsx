/**
 * Carbon colours as plain values, for the few places that cannot read a CSS variable: the browser's
 * `themeColor` and generated images such as the sign-in QR code. Everything else uses the tokens in
 * `tokens.css`; `colors.test.ts` keeps these equal to them.
 */
export const carbonColors = {
  /** --gds-interactive (blue 60) */
  interactive: "#0f62fe",
  /** --gds-color-gray-100: Carbon's darkest grey, for dark marks on white */
  gray100: "#161616",
  /** --gds-color-white */
  white: "#ffffff",
} as const
