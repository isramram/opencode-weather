import { c } from "../utils/colors.ts";
import type { TemperatureUnit } from "../types/index.ts";

export function printHeader(): void {
  console.clear();
  console.log(c.cyan("════════════════════════════════════════"));
  console.log(c.boldCyan("         WEATHER CLI                    "));
  console.log(c.cyan("════════════════════════════════════════"));
}

export function printMenu(citiesCount: number, unit: TemperatureUnit, defaultCityName?: string): void {
  printHeader();
  const unitSymbol = unit === "fahrenheit" ? "°F" : "°C";
  const defaultLabel = defaultCityName ? ` [${defaultCityName}]` : " [No configurada]";

  console.log(`  ${c.cyan("1.")} Clima de ciudad default${defaultLabel}`);
  console.log(`  ${c.cyan("2.")} Clima de todas las ciudades (${citiesCount})`);
  console.log(`  ${c.cyan("3.")} Buscar y agregar ciudad`);
  console.log(`  ${c.cyan("4.")} Eliminar ciudad`);
  console.log(`  ${c.cyan("5.")} Establecer ciudad default`);
  console.log(`  ${c.cyan("6.")} Pronóstico de 7 días`);
  console.log(`  ${c.cyan("8.")} Ajustes (${unitSymbol})`);
  console.log(`  ${c.cyan("9.")} Salir`);
  console.log(c.cyan("════════════════════════════════════════"));
}

