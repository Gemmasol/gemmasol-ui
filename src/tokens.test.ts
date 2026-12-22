import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

/** The generated tokens are Carbon v11's grey 10 values, and the app's theme points at them. */
const read = (file: string) => readFileSync(fileURLToPath(new URL(file, import.meta.url)), "utf8");
const tokens = read("./tokens.css");
const carbon = read("./theme.css");
const token = (name: string) => tokens.match(new RegExp(`--gds-${name}: ([^;]+);`))?.[1];

describe("Carbon tokens", () => {
  it("are Carbon v11's grey 10 theme values", () => {
    expect({
      background: token("background"),
      layer01: token("layer-01"),
      field01: token("field-01"),
      borderSubtle01: token("border-subtle-01"),
      textPrimary: token("text-primary"),
      textSecondary: token("text-secondary"),
      interactive: token("interactive"),
      focus: token("focus"),
      supportError: token("support-error"),
      supportSuccess: token("support-success"),
      buttonPrimary: token("button-primary"),
      buttonPrimaryHover: token("button-primary-hover"),
    }).toEqual({
      background: "#f4f4f4",
      layer01: "#ffffff",
      field01: "#ffffff",
      borderSubtle01: "#e0e0e0",
      textPrimary: "#161616",
      textSecondary: "#525252",
      interactive: "#0f62fe",
      focus: "#0f62fe",
      supportError: "#da1e28",
      supportSuccess: "#24a148",
      buttonPrimary: "#0f62fe",
      buttonPrimaryHover: "#0050e6",
    });
    expect(token("spacing-05")).toBe("1rem");
    expect(token("body-compact-01-font-size")).toBe("0.875rem");
  });

  it("make the app square, in DM Sans, with Carbon blue as the brand and flat surfaces", () => {
    expect(carbon).toMatch(/--radius: 0rem;/);
    expect(carbon).toMatch(/--font-sans: "DM Sans Variable"/);
    expect(carbon).toMatch(/--color-brand-600: var\(--gds-color-blue-60\);/);
    expect(carbon).toMatch(/--color-ink: var\(--gds-text-primary\);/);
    expect(carbon).toMatch(/--shadow-sm: none;/);
    expect(carbon).toMatch(/--color-red-600: var\(--gds-color-red-60\);/);
  });
});
