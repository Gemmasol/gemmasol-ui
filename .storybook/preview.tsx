import type { Preview } from "@storybook/react-vite";

import "@fontsource-variable/dm-sans/wght.css";
import "../src/styles.css";
import "./docs.css";
import { theme } from "./theme.js";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
    controls: { expanded: true },
    docs: { theme },
  },
};

export default preview;
