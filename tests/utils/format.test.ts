import { describe, expect, it } from "bun:test";
import { formatCityName } from "../../src/utils/format.ts";

describe("utils/format", () => {
  it("should format city name with admin1 and country", () => {
    const formatted = formatCityName({
      id: 1,
      name: "Ottawa",
      latitude: 45.41,
      longitude: -75.69,
      country: "Canadá",
      admin1: "Ontario",
    });
    expect(formatted).toBe("Ottawa (Ontario, Canadá)");
  });
});
