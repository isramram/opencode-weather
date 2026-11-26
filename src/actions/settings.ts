import { pause } from "../presentation/index.ts";
import { saveConfig } from "../storage/index.ts";
import type { AppConfig } from "../types/index.ts";
import { c } from "../utils/colors.ts";

export async function handleSettings(config: AppConfig): Promise<void> {
  console.log("\n" + c.cyan("════════════════════════════════════════"));
  console.log(c.boldCyan("            AJUSTES                     "));
  console.log(c.cyan("════════════════════════════════════════"));
  console.log(`Unidad actual: ${config.unit === "celsius" ? "Celsius (°C)" : "Fahrenheit (°F)"}\n`);
  console.log(`  ${c.cyan("1.")} Celsius (°C)`);
  console.log(`  ${c.cyan("2.")} Fahrenheit (°F)`);
  console.log(`  ${c.cyan("0.")} Volver`);
  console.log(c.cyan("════════════════════════════════════════"));

  const option = prompt("Selecciona una opción: ");
  if (option?.trim() === "1") {
    config.unit = "celsius";
    await saveConfig(config);
    console.log(c.green("✅ Unidad establecida en Celsius (°C)."));
  } else if (option?.trim() === "2") {
    config.unit = "fahrenheit";
    await saveConfig(config);
    console.log(c.green("✅ Unidad establecida en Fahrenheit (°F)."));
  } else {
    console.log("Sin cambios.");
  }
  pause();
}

