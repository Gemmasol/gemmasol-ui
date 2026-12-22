// @vitest-environment jsdom
import { composeStories } from "@storybook/react-vite";
import { describe, expect, it, vi } from "vitest";

import { renderWithAxe } from "./testing/a11y.js";

vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });

type StoryModule = Parameters<typeof composeStories>[0];
const modules = import.meta.glob<StoryModule>("./**/*.stories.tsx", { eager: true });
const sources = import.meta.glob<string>("./components/*.stories.tsx", { eager: true, query: "?raw", import: "default" });
const files = Object.keys(import.meta.glob("./components/*.tsx")).map((path) => path.replace("./components/", ""));

/** Every story renders, with no serious accessibility problem. */
describe.each(Object.entries(modules))("%s", (_file, module) => {
  it.each(Object.entries(composeStories(module)))("%s", async (_name, Story) => {
    const Component = Story as React.ComponentType;
    const { view, problems } = await renderWithAxe(<Component />);
    expect(view.container.childElementCount).toBeGreaterThan(0);
    expect(problems).toEqual([]);
  });
});

/** Values and classes other modules use, with nothing to show by themselves. */
const SUPPORT = ["colors", "field-styles"];

describe("coverage", () => {
  it("shows every component module in a story", () => {
    const stories = Object.values(sources).join("\n");
    const missing = files
      .filter((file) => !/\.(stories|test)\.tsx$/.test(file))
      .map((file) => file.replace(/\.tsx$/, ""))
      .filter((name) => !SUPPORT.includes(name) && !stories.includes(`from "./${name}.js"`));
    expect(files.length).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });
});
