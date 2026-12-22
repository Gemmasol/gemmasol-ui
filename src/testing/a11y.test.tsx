// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

import { Alert } from "../components/notification.js";
import { Button } from "../components/button.js";
import { renderWithAxe } from "./a11y.js";

/** The accessibility harness itself works on the components and catches a real problem. */
describe("accessibility harness", () => {
  it("passes accessible components", async () => {
    expect((await renderWithAxe(<Button>Guardar</Button>)).problems).toEqual([]);
    expect((await renderWithAxe(<Alert tone="error" title="Não foi possível guardar.">Tente novamente.</Alert>)).problems).toEqual([]);
  });

  it("fails an icon-only button without a name", async () => {
    const { problems } = await renderWithAxe(<Button><svg aria-hidden="true" /></Button>);
    expect(problems.some((problem) => problem.startsWith("button-name"))).toBe(true);
  });
});
