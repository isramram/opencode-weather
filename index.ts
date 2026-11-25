import { getCityWeather, searchCities } from "./src/api.ts";
import { getDefaultCity, loadConfig, saveConfig } from "./src/storage.ts";
import type { AppConfig, CityWeather } from "./src/types.ts";
import {
  formatCityName,
  printAllWeather,
  printMenu,
  printWeatherCard,
} from "./src/ui.ts";

function pause(): void {
  prompt("\nPresiona Enter para continuar...");
}

async function handleDefaultCityWeather(config: AppConfig): Promise<void> {
  const defaultCity = getDefaultCity(config);
  if (!defaultCity) {
    console.log("\n⚠️  No tienes una ciudad por defecto configurada.");
    console.log("   Usa la opción 5 para establecerla o la opción 3 para agregar una.");
    pause();
    return;
  }

  console.log(`\n⏳ Obteniendo el clima de ${formatCityName(defaultCity)}...`);
  try {
    const weather = await getCityWeather(defaultCity, config.unit);
    printWeatherCard(weather, true);
  } catch (error) {
    console.error(`\n❌ Error: ${error instanceof Error ? error.message : "Desconocido"}`);
  }
  pause();
}

async function handleAllCitiesWeather(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log("\n⚠️  No tienes ciudades registradas.");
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
    console.log("⚠️  Algunas ciudades no pudieron ser consultadas:");
    for (const err of errors) {
      console.log(`   - ${err}`);
    }
  }

  pause();
}

async function handleAddCity(config: AppConfig): Promise<void> {
  const query = prompt("\n🔎 Ingresa el nombre de la ciudad a buscar: ");
  if (!query || query.trim().length === 0) {
    console.log("Operación cancelada.");
    pause();
    return;
  }

  console.log("Buscando coincidencias...");
  try {
    const cities = await searchCities(query.trim(), 5);
    if (cities.length === 0) {
      console.log(`No se encontraron resultados para "${query.trim()}".`);
      pause();
      return;
    }

    console.log("\nCoincidencias encontradas:");
    cities.forEach((city, idx) => {
      console.log(`  ${idx + 1}. ${formatCityName(city)}`);
    });
    console.log("  0. Cancelar");

    const selectionStr = prompt("\nSelecciona el número de la ciudad a registrar: ");
    if (!selectionStr) return;

    const selection = parseInt(selectionStr.trim(), 10);
    if (isNaN(selection) || selection < 0 || selection > cities.length) {
      console.log("Selección no válida.");
      pause();
      return;
    }

    if (selection === 0) {
      console.log("Registro cancelado.");
      pause();
      return;
    }

    const selectedCity = cities[selection - 1];
    if (!selectedCity) return;

    const alreadyExists = config.cities.some((c) => c.id === selectedCity.id);
    if (alreadyExists) {
      console.log(`\n⚠️  La ciudad "${selectedCity.name}" ya está registrada.`);
      pause();
      return;
    }

    config.cities.push(selectedCity);

    // Si es la primera ciudad o no hay default, proponer como default
    if (!config.defaultCityId || config.cities.length === 1) {
      const setAsDefault = prompt(`¿Deseas establecer "${selectedCity.name}" como ciudad por defecto? (s/n): `);
      if (setAsDefault?.trim().toLowerCase() === "s" || setAsDefault?.trim().toLowerCase() === "si" || setAsDefault?.trim().toLowerCase() === "sí") {
        config.defaultCityId = selectedCity.id;
      }
    }

    await saveConfig(config);
    console.log(`\n✅ Ciudad "${formatCityName(selectedCity)}" agregada correctamente.`);
  } catch (error) {
    console.error(`\n❌ Error en la búsqueda: ${error instanceof Error ? error.message : "Desconocido"}`);
  }
  pause();
}

async function handleDeleteCity(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log("\n⚠️  No hay ciudades registradas para eliminar.");
    pause();
    return;
  }

  console.log("\nCiudades registradas:");
  config.cities.forEach((city, idx) => {
    const isDefault = city.id === config.defaultCityId ? " [DEFAULT]" : "";
    console.log(`  ${idx + 1}. ${formatCityName(city)}${isDefault}`);
  });
  console.log("  0. Cancelar");

  const selectionStr = prompt("\nSelecciona el número de la ciudad que deseas eliminar: ");
  if (!selectionStr) return;

  const selection = parseInt(selectionStr.trim(), 10);
  if (isNaN(selection) || selection < 0 || selection > config.cities.length) {
    console.log("Selección no válida.");
    pause();
    return;
  }

  if (selection === 0) {
    console.log("Operación cancelada.");
    pause();
    return;
  }

  const removed = config.cities.splice(selection - 1, 1)[0];
  if (removed && removed.id === config.defaultCityId) {
    config.defaultCityId = config.cities.length > 0 ? config.cities[0]?.id : undefined;
    if (config.defaultCityId) {
      const newDef = config.cities.find((c) => c.id === config.defaultCityId);
      console.log(`\nℹ️  La ciudad default fue eliminada. Nueva ciudad default: ${newDef?.name}`);
    } else {
      console.log("\nℹ️  La ciudad default fue eliminada. Ya no hay ciudad por defecto.");
    }
  }

  await saveConfig(config);
  console.log(`\n✅ Ciudad "${removed?.name}" eliminada correctamente.`);
  pause();
}

async function handleSetDefaultCity(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log("\n⚠️  No hay ciudades registradas. Primero agrega una con la opción 3.");
    pause();
    return;
  }

  console.log("\nSelecciona la nueva ciudad por defecto:");
  config.cities.forEach((city, idx) => {
    const isDefault = city.id === config.defaultCityId ? " (Actual default)" : "";
    console.log(`  ${idx + 1}. ${formatCityName(city)}${isDefault}`);
  });
  console.log("  0. Cancelar");

  const selectionStr = prompt("\nSelecciona el número: ");
  if (!selectionStr) return;

  const selection = parseInt(selectionStr.trim(), 10);
  if (isNaN(selection) || selection < 0 || selection > config.cities.length) {
    console.log("Selección no válida.");
    pause();
    return;
  }

  if (selection === 0) {
    console.log("Operación cancelada.");
    pause();
    return;
  }

  const selected = config.cities[selection - 1];
  if (!selected) return;

  config.defaultCityId = selected.id;
  await saveConfig(config);
  console.log(`\n✅ "${selected.name}" ha sido establecida como ciudad por defecto.`);
  pause();
}

async function handleSettings(config: AppConfig): Promise<void> {
  console.log("\n════════════════════════════════════════");
  console.log("            AJUSTES                     ");
  console.log("════════════════════════════════════════");
  console.log(`Unidad actual: ${config.unit === "celsius" ? "Celsius (°C)" : "Fahrenheit (°F)"}\n`);
  console.log("  1. Celsius (°C)");
  console.log("  2. Fahrenheit (°F)");
  console.log("  0. Volver");
  console.log("════════════════════════════════════════");

  const option = prompt("Selecciona una opción: ");
  if (option?.trim() === "1") {
    config.unit = "celsius";
    await saveConfig(config);
    console.log("✅ Unidad establecida en Celsius (°C).");
  } else if (option?.trim() === "2") {
    config.unit = "fahrenheit";
    await saveConfig(config);
    console.log("✅ Unidad establecida en Fahrenheit (°F).");
  } else {
    console.log("Sin cambios.");
  }
  pause();
}

async function main(): Promise<void> {
  const config = await loadConfig();

  while (true) {
    const defaultCity = getDefaultCity(config);
    printMenu(config.cities.length, config.unit, defaultCity?.name);

    const input = prompt("  Selecciona una opción: ");
    if (input === null) {
      console.log("\nSaliendo de WEATHER CLI... ¡Hasta luego! 👋\n");
      break;
    }

    const choice = input.trim();

    switch (choice) {
      case "1":
        await handleDefaultCityWeather(config);
        break;
      case "2":
        await handleAllCitiesWeather(config);
        break;
      case "3":
        await handleAddCity(config);
        break;
      case "4":
        await handleDeleteCity(config);
        break;
      case "5":
        await handleSetDefaultCity(config);
        break;
      case "8":
        await handleSettings(config);
        break;
      case "9":
        console.log("\nSaliendo de WEATHER CLI... ¡Hasta luego! 👋\n");
        process.exit(0);
        break;
      default:
        console.log("\n❌ Opción no válida. Por favor, selecciona una opción del menú.");
        pause();
        break;
    }
  }
}

main().catch((err) => {
  console.error("Error fatal:", err);
  process.exit(1);
});
