import { describe, expect, it } from "bun:test";
import { getDefaultCity, loadConfig, saveConfig } from "../../src/storage/index.ts";

describe("storage/index", () => {
  it("should manage storage and default city correctly", async () => {
    const testConfig = {
      defaultCityId: 999,
      unit: "celsius" as const,
      cities: [
        {
          id: 999,
          name: "Test City",
          latitude: 10,
          longitude: 20,
        },
      ],
    };

    await saveConfig(testConfig);
    const loaded = await loadConfig();
    expect(loaded.cities.length).toBe(1);
    expect(loaded.cities[0]?.name).toBe("Test City");

    const defaultCity = getDefaultCity(loaded);
    expect(defaultCity?.id).toBe(999);
  });
});
