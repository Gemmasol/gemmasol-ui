import { describe, expect, it } from "vitest";

import { formatCve } from "./format.js";

describe("formatCve", () => {
  it("groups thousands with non-breaking spaces", () => {
    expect(formatCve(2900)).toBe("2 900 CVE");
    expect(formatCve(29000)).toBe("29 000 CVE");
    expect(formatCve(950)).toBe("950 CVE");
  });
});
