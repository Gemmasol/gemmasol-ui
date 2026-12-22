import axe, { type ImpactValue, type Result } from "axe-core";
import { cleanup, render, type RenderResult } from "@testing-library/react";
import type { ReactElement } from "react";

/**
 * Every `@gemmasol/ui` component, in each state, is rendered in jsdom and checked
 * with axe. Serious and critical issues fail the test. Rules that need real layout (colour contrast,
 * target size) are left to the browser check (`test:a11y`, Playwright), where CSS is applied.
 *
 * Use in a `*.test.tsx` file that starts with `// @vitest-environment jsdom`.
 */
const BLOCKING: ImpactValue[] = ["serious", "critical"];

export async function axeViolations(container: Element): Promise<Result[]> {
  const results = await axe.run(container, {
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false }, region: { enabled: false } },
  });
  return results.violations.filter((violation) => violation.impact && BLOCKING.includes(violation.impact));
}

/** Renders `ui` alone and returns it with its blocking axe violations (as "rule: target" lines). */
export async function renderWithAxe(ui: ReactElement): Promise<{ view: RenderResult; problems: string[] }> {
  cleanup();
  const view = render(ui);
  const violations = await axeViolations(view.container);
  const problems = violations.flatMap((violation) => violation.nodes.map((node) => `${violation.id}: ${node.target.join(" ")}`));
  return { view, problems };
}
