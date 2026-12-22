import type { Preview } from "@storybook/react-vite";

import "@fontsource-variable/dm-sans/wght.css";
import "../src/styles.css";
import "./docs.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
    controls: { expanded: true },
  },
};

export default preview;
