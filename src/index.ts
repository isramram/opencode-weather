import {
  handleAddCity,
  handleAllCitiesWeather,
  handleDefaultCityWeather,
  handleDeleteCity,
  handleSetDefaultCity,
  handleSettings,
  handleSevenDayForecast,
} from "./actions/index.ts";
import { printMenu } from "./presentation/index.ts";
import { getDefaultCity, loadConfig } from "./storage/index.ts";
import { c } from "./utils/colors.ts";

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
      case "6":
        await handleSevenDayForecast(config);
        break;
      case "8":
        await handleSettings(config);
        break;
      case "9":
        console.log(`\n${c.cyan("Saliendo de WEATHER CLI... ¡Hasta luego! 👋\n")}`);
        process.exit(0);
        break;
      default:
        console.log(`\n${c.red("❌ Opción no válida. Por favor, selecciona una opción del menú.")}`);
        prompt("\nPresiona Enter para continuar...");
        break;
    }
  }
}

main().catch((err) => {
  console.error("Error fatal:", err);
  process.exit(1);
});

