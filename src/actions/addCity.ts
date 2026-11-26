import { searchCities } from "../api/index.ts";
import { pause } from "../presentation/index.ts";
import { saveConfig } from "../storage/index.ts";
import type { AppConfig } from "../types/index.ts";
import { c } from "../utils/colors.ts";
import { formatCityName } from "../utils/format.ts";

export async function handleAddCity(config: AppConfig): Promise<void> {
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
      console.log(c.yellow(`No se encontraron resultados para "${query.trim()}".`));
      pause();
      return;
    }

    console.log("\nCoincidencias encontradas:");
    cities.forEach((city, idx) => {
      console.log(`  ${c.cyan(`${idx + 1}.`)} ${formatCityName(city)}`);
    });
    console.log(`  ${c.cyan("0.")} Cancelar`);

    const selectionStr = prompt("\nSelecciona el número de la ciudad a registrar: ");
    if (!selectionStr) return;

    const selection = parseInt(selectionStr.trim(), 10);
    if (isNaN(selection) || selection < 0 || selection > cities.length) {
      console.log(c.red("Selección no válida."));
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
      console.log(c.yellow(`\n⚠️  La ciudad "${selectedCity.name}" ya está registrada.`));
      pause();
      return;
    }

    config.cities.push(selectedCity);

    if (!config.defaultCityId || config.cities.length === 1) {
      const setAsDefault = prompt(`¿Deseas establecer "${selectedCity.name}" como ciudad por defecto? (s/n): `);
      if (setAsDefault?.trim().toLowerCase() === "s" || setAsDefault?.trim().toLowerCase() === "si" || setAsDefault?.trim().toLowerCase() === "sí") {
        config.defaultCityId = selectedCity.id;
      }
    }

    await saveConfig(config);
    console.log(`\n${c.green(`✅ Ciudad "${formatCityName(selectedCity)}" agregada correctamente.`)}`);
  } catch (error) {
    console.error(`\n${c.red(`❌ Error en la búsqueda: ${error instanceof Error ? error.message : "Desconocido"}`)}`);
  }
  pause();
}

