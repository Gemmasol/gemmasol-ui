import { create } from "storybook/theming";

/** Storybook's own interface (sidebar, toolbar, docs pages) in DM Sans, like the components. */
export const theme = create({
  base: "light",
  fontBase: '"DM Sans Variable", ui-sans-serif, system-ui, sans-serif',
});
