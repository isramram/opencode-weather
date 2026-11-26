import { getCityDailyForecast, getCityWeather } from "../api/index.ts";
import { getDefaultCity } from "../storage/index.ts";
import { c } from "../utils/colors.ts";
import { formatCityName } from "../utils/format.ts";
import { pause, printDailyForecast, printWeatherCard } from "../presentation/index.ts";
import type { AppConfig, City } from "../types/index.ts";

export async function handleDefaultCityWeather(config: AppConfig): Promise<void> {
  const defaultCity = getDefaultCity(config);
  if (!defaultCity) {
    console.log(c.yellow("\n⚠️  No tienes una ciudad por defecto configurada."));
    console.log("   Usa la opción 5 para establecerla o la opción 3 para agregar una.");
    pause();
    return;
  }

  console.log(`\n⏳ Obteniendo el clima de ${formatCityName(defaultCity)}...`);
  try {
    const weather = await getCityWeather(defaultCity, config.unit);
    printWeatherCard(weather, true);
  } catch (error) {
    console.error(`\n${c.red(`❌ Error: ${error instanceof Error ? error.message : "Desconocido"}`)}`);
  }
  pause();
}

export async function handleSevenDayForecast(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log(c.yellow("\n⚠️  No tienes ciudades registradas."));
    console.log("   Usa la opción 3 para buscar y registrar ciudades.");
    pause();
    return;
  }

  let targetCity: City | undefined;

  const defaultCity = getDefaultCity(config);

  if (config.cities.length === 1 && defaultCity) {
    targetCity = defaultCity;
  } else {
    console.log("\nSelecciona la ciudad para consultar el pronóstico de 7 días:");
    config.cities.forEach((city, idx) => {
      const isDefault = city.id === config.defaultCityId ? " [DEFAULT]" : "";
      console.log(`  ${c.cyan(`${idx + 1}.`)} ${formatCityName(city)}${isDefault}`);
    });
    console.log(`  ${c.cyan("0.")} Cancelar`);

    const selectionStr = prompt("\nSelecciona el número de la ciudad: ");
    if (!selectionStr) return;

    const selection = parseInt(selectionStr.trim(), 10);
    if (isNaN(selection) || selection < 0 || selection > config.cities.length) {
      console.log(c.red("Selección no válida."));
      pause();
      return;
    }

    if (selection === 0) {
      console.log("Operación cancelada.");
      pause();
      return;
    }

    targetCity = config.cities[selection - 1];
  }

  if (!targetCity) return;

  console.log(`\n⏳ Obteniendo pronóstico de 7 días para ${formatCityName(targetCity)}...`);
  try {
    const forecast = await getCityDailyForecast(targetCity, config.unit);
    printDailyForecast(forecast);
  } catch (error) {
    console.error(`\n${c.red(`❌ Error: ${error instanceof Error ? error.message : "Desconocido"}`)}`);
  }
  pause();
}

