import { describe, expect, it } from "bun:test";
import { getCityDailyForecast, getCityWeather, searchCities } from "../../src/api/index.ts";

describe("api/index", () => {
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
});
