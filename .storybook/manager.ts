import { addons } from "storybook/manager-api";

import { theme } from "./theme.js";
import { productTitle } from "./title.js";

addons.setConfig({ theme });

// Storybook sets the tab title on every page change; name the product in it instead.
const rename = () => {
  const title = productTitle(document.title);
  if (title !== document.title) document.title = title;
};
new MutationObserver(rename).observe(document.head, { subtree: true, childList: true, characterData: true });
rename();
