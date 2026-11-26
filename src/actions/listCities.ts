import { getCityWeather } from "../api/index.ts";
import { pause, printAllWeather } from "../presentation/index.ts";
import type { AppConfig, CityWeather } from "../types/index.ts";
import { c } from "../utils/colors.ts";

export async function handleAllCitiesWeather(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log(c.yellow("\n⚠️  No tienes ciudades registradas."));
    console.log("   Usa la opción 3 para buscar y registrar ciudades.");
    pause();
    return;
  }

  console.log(`\n⏳ Obteniendo el clima de ${config.cities.length} ciudades...`);
  const promises = config.cities.map((city) => getCityWeather(city, config.unit));
  const results = await Promise.allSettled(promises);

  const weatherList: CityWeather[] = [];
  const errors: string[] = [];

  for (let i = 0; i < results.length; i++) {
    const res = results[i];
    const city = config.cities[i];
    if (!city) continue;

    if (res?.status === "fulfilled") {
      weatherList.push(res.value);
    } else {
      errors.push(`${city.name}: ${res?.reason instanceof Error ? res.reason.message : "Fallo de red"}`);
    }
  }

  printAllWeather(weatherList, config.defaultCityId);

  if (errors.length > 0) {
    console.log(c.yellow("⚠️  Algunas ciudades no pudieron ser consultadas:"));
    for (const err of errors) {
      console.log(c.red(`   - ${err}`));
    }
  }

  pause();
}

