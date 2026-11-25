import { describe, expect, it } from "bun:test";
import { getCityWeather, searchCities } from "../src/api.ts";
import { getDefaultCity, loadConfig, saveConfig } from "../src/storage.ts";
import { formatCityName, getWeatherDescription } from "../src/ui.ts";

describe("Weather CLI core logic", () => {
  it("should get weather description for code 0", () => {
    const desc = getWeatherDescription(0);
    expect(desc.text).toBe("Cielo despejado");
    expect(desc.icon).toBe("☀️");
  });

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

  it("should search for cities using Geocoding API", async () => {
    const results = await searchCities("Ottawa", 1);
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.name).toBe("Ottawa");
    expect(results[0]?.latitude).toBeDefined();
    expect(results[0]?.longitude).toBeDefined();
  });

  it("should fetch weather forecast for a city", async () => {
    const weather = await getCityWeather(
      {
        id: 1,
        name: "Ottawa",
        latitude: 45.41117,
        longitude: -75.69812,
      },
      "celsius"
    );
    expect(weather.city.name).toBe("Ottawa");
    expect(typeof weather.temperature).toBe("number");
    expect(weather.unit).toBe("°C");
  });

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
