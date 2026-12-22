import type { Preview } from "@storybook/react-vite";

import "@fontsource-variable/dm-sans/wght.css";
import "../src/styles.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
    controls: { expanded: true },
    options: { storySort: { order: ["Introduction", "Guides", ["Installation", "Buttons", "Forms", "Accessibility"], "Foundations", "Actions", "Forms", "Feedback", "Data", "Layout", "Navigation", "Changelog"] } },
  },
};

export default preview;
