import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import remarkGfm from "remark-gfm";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.mdx", "../src/**/*.stories.tsx"],
  addons: [
    // MDX has no tables by itself: the guides use them.
    { name: "@storybook/addon-docs", options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } },
    "@storybook/addon-a11y",
  ],
  core: { disableTelemetry: true },
  // DM Sans for Storybook's own interface: manager-head.html points at these files.
  staticDirs: [{ from: "../node_modules/@fontsource-variable/dm-sans/files", to: "/fonts/dm-sans" }],
  // The sidebar's order. Storybook 11 reads it here; `storySort` in preview.tsx is ignored.
  storySorts: [{ order: ["Introduction", "Guides", ["Installation", "Which component", "Buttons", "Forms", "Websites", "Accessibility"], "Foundations", "Actions", "Forms", "Feedback", "Data", "Layout", "Navigation", "Templates", ["Pages", "Hero", "Sections", "Cards"], "Changelog"] }],
  viteFinal: (vite) => ({ ...vite, plugins: [...(vite.plugins ?? []), tailwindcss()] }),
};

export default config;
