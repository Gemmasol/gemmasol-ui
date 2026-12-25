import { create } from "storybook/theming";

import { PRODUCT } from "./title.js";

/** Storybook's own interface (sidebar, toolbar, docs pages) in DM Sans, like the components, under the product's name. */
export const theme = create({
  base: "light",
  brandTitle: PRODUCT,
  brandUrl: "./",
  brandTarget: "_self",
  fontBase: '"DM Sans Variable", ui-sans-serif, system-ui, sans-serif',
});
