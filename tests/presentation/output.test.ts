import { describe, expect, it } from "bun:test";
import { getWeatherDescription } from "../../src/presentation/output.ts";

describe("presentation/output", () => {
  it("should get weather description for code 0", () => {
    const desc = getWeatherDescription(0);
    expect(desc.text).toBe("Cielo despejado");
    expect(desc.icon).toBe("☀️");
  });
});
