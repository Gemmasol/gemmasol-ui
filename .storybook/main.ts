import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import remarkGfm from "remark-gfm";
import type { Plugin } from "vite";

import { siteFiles } from "../scripts/site/files.mjs";

const types: Record<string, string> = { html: "text/html", css: "text/css", xml: "application/xml", txt: "text/plain" };

/** The dev server answers for the public pages, which the build writes as files. */
const publicPages: Plugin = {
  name: "gemmasol-public-pages",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const path = request.url!.split("?")[0]!.slice(1);
      const file = path.endsWith("/") ? `${path}index.html` : path;
      // Storybook's own index.html is not one of them: siteFiles() does not have it.
      const files = siteFiles();
      // "/componentes" goes to "/componentes/", as on GitHub Pages.
      if (files[`${path}/index.html`] !== undefined) {
        response.writeHead(301, { Location: `/${path}/` });
        return response.end();
      }
      const content = files[file];
      if (content === undefined) return next();
      response.setHeader("Content-Type", `${types[file.split(".").pop()!]}; charset=utf-8`);
      response.end(content);
    });
  },
};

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
  // GEMMASOL's icon as the favicon: Storybook takes favicon.svg from a folder served at the root.
  staticDirs: [
    { from: "../node_modules/@fontsource-variable/dm-sans/files", to: "/fonts/dm-sans" },
    { from: "./brand", to: "/" },
  ],
  // The sidebar's order. Storybook 11 reads it here; `storySort` in preview.tsx is ignored.
  storySorts: [{ order: ["Introduction", "Guides", ["Installation", "Which component", "Buttons", "Forms", "Websites", "Accessibility"], "Foundations", "Actions", "Forms", "Feedback", "Data", "Layout", "Navigation", "Templates", ["Pages", "Hero", "Sections", "Cards"], "Changelog"] }],
  viteFinal: (vite) => ({ ...vite, plugins: [...(vite.plugins ?? []), tailwindcss(), publicPages] }),
};

export default config;
