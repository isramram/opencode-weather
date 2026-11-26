import { describe, expect, it } from "bun:test";
import { c, colors } from "../../src/utils/colors.ts";

describe("utils/colors", () => {
  it("should apply ANSI color codes correctly", () => {
    expect(c.cyan("test")).toBe(`${colors.cyan}test${colors.reset}`);
    expect(c.yellow(20)).toBe(`${colors.yellow}20${colors.reset}`);
    expect(c.green("ok")).toBe(`${colors.green}ok${colors.reset}`);
    expect(c.red("err")).toBe(`${colors.red}err${colors.reset}`);
  });
});
