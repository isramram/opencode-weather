import { pause } from "../presentation/index.ts";
import { saveConfig } from "../storage/index.ts";
import type { AppConfig } from "../types/index.ts";
import { c } from "../utils/colors.ts";
import { formatCityName } from "../utils/format.ts";

export async function handleDeleteCity(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log(c.yellow("\n⚠️  No hay ciudades registradas para eliminar."));
    pause();
    return;
  }

  console.log("\nCiudades registradas:");
  config.cities.forEach((city, idx) => {
    const isDefault = city.id === config.defaultCityId ? " [DEFAULT]" : "";
    console.log(`  ${c.cyan(`${idx + 1}.`)} ${formatCityName(city)}${isDefault}`);
  });
  console.log(`  ${c.cyan("0.")} Cancelar`);

  const selectionStr = prompt("\nSelecciona el número de la ciudad que deseas eliminar: ");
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
  console.log(`\n${c.green(`✅ Ciudad "${removed?.name}" eliminada correctamente.`)}`);
  pause();
}

