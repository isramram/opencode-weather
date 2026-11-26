import { pause } from "../presentation/index.ts";
import { saveConfig } from "../storage/index.ts";
import type { AppConfig } from "../types/index.ts";
import { c } from "../utils/colors.ts";
import { formatCityName } from "../utils/format.ts";

export async function handleSetDefaultCity(config: AppConfig): Promise<void> {
  if (config.cities.length === 0) {
    console.log(c.yellow("\n⚠️  No hay ciudades registradas. Primero agrega una con la opción 3."));
    pause();
    return;
  }

  console.log("\nSelecciona la nueva ciudad por defecto:");
  config.cities.forEach((city, idx) => {
    const isDefault = city.id === config.defaultCityId ? " (Actual default)" : "";
    console.log(`  ${c.cyan(`${idx + 1}.`)} ${formatCityName(city)}${isDefault}`);
  });
  console.log(`  ${c.cyan("0.")} Cancelar`);

  const selectionStr = prompt("\nSelecciona el número: ");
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

  const selected = config.cities[selection - 1];
  if (!selected) return;

  config.defaultCityId = selected.id;
  await saveConfig(config);
  console.log(`\n${c.green(`✅ "${selected.name}" ha sido establecida como ciudad por defecto.`)}`);
  pause();
}

