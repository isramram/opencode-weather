import { describe, expect, it } from "bun:test";
import { getCityDailyForecast, getCityWeather, searchCities } from "../src/api/index.ts";
import { c, colors } from "../src/utils/colors.ts";
import { getDefaultCity, loadConfig, saveConfig } from "../src/storage/index.ts";
import { getWeatherDescription } from "../src/presentation/output.ts";
import { formatCityName } from "../src/utils/format.ts";

describe("Weather CLI core logic", () => {
  it("should apply ANSI color codes correctly", () => {
    expect(c.cyan("test")).toBe(`${colors.cyan}test${colors.reset}`);
    expect(c.yellow(20)).toBe(`${colors.yellow}20${colors.reset}`);
    expect(c.green("ok")).toBe(`${colors.green}ok${colors.reset}`);
    expect(c.red("err")).toBe(`${colors.red}err${colors.reset}`);
  });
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

  it("should fetch 7-day weather forecast for a city", async () => {
    const forecast = await getCityDailyForecast(
      {
        id: 1,
        name: "Ottawa",
        latitude: 45.41117,
        longitude: -75.69812,
      },
      "celsius"
    );
    expect(forecast.city.name).toBe("Ottawa");
    expect(forecast.days.length).toBeGreaterThanOrEqual(7);
    expect(forecast.unit).toBe("°C");

    const firstDay = forecast.days[0];
    expect(firstDay).toBeDefined();
    expect(firstDay?.date).toBeDefined();
    expect(firstDay?.dayName.length).toBeGreaterThan(0);
    expect(typeof firstDay?.maxTemp).toBe("number");
    expect(typeof firstDay?.minTemp).toBe("number");
    expect(typeof firstDay?.weatherCode).toBe("number");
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
