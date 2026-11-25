import type { City, CityWeather, TemperatureUnit } from "./types.ts";

export function getWeatherDescription(code: number): { text: string; icon: string } {
  switch (code) {
    case 0:
      return { text: "Cielo despejado", icon: "☀️" };
    case 1:
      return { text: "Mayormente despejado", icon: "🌤️" };
    case 2:
      return { text: "Parcialmente nublado", icon: "⛅" };
    case 3:
      return { text: "Nublado", icon: "☁️" };
    case 45:
    case 48:
      return { text: "Niebla", icon: "🌫️" };
    case 51:
    case 53:
    case 55:
      return { text: "Llovizna", icon: "🌦️" };
    case 56:
    case 57:
      return { text: "Llovizna helada", icon: "🌧️" };
    case 61:
      return { text: "Lluvia ligera", icon: "🌧️" };
    case 63:
      return { text: "Lluvia moderada", icon: "🌧️" };
    case 65:
      return { text: "Lluvia fuerte", icon: "🌧️" };
    case 66:
    case 67:
      return { text: "Lluvia helada", icon: "🌨️" };
    case 71:
      return { text: "Nevada ligera", icon: "🌨️" };
    case 73:
      return { text: "Nevada moderada", icon: "❄️" };
    case 75:
      return { text: "Nevada fuerte", icon: "❄️" };
    case 77:
      return { text: "Granizo", icon: "🌨️" };
    case 80:
    case 81:
    case 82:
      return { text: "Chubascos", icon: "🌦️" };
    case 85:
    case 86:
      return { text: "Chubascos de nieve", icon: "🌨️" };
    case 95:
      return { text: "Tormenta eléctrica", icon: "⛈️" };
    case 96:
    case 99:
      return { text: "Tormenta con granizo", icon: "⛈️" };
    default:
      return { text: "Variable", icon: "🌡️" };
  }
}

export function formatCityName(city: City): string {
  const parts = [city.name];
  const regionParts = [city.admin1, city.country].filter(Boolean);
  if (regionParts.length > 0) {
    parts.push(`(${regionParts.join(", ")})`);
  }
  return parts.join(" ");
}

export function printHeader(): void {
  console.clear();
  console.log("════════════════════════════════════════");
  console.log("         WEATHER CLI                    ");
  console.log("════════════════════════════════════════");
}

export function printMenu(citiesCount: number, unit: TemperatureUnit, defaultCityName?: string): void {
  printHeader();
  const unitSymbol = unit === "fahrenheit" ? "°F" : "°C";
  const defaultLabel = defaultCityName ? ` [${defaultCityName}]` : " [No configurada]";

  console.log(`  1. Clima de ciudad default${defaultLabel}`);
  console.log(`  2. Clima de todas las ciudades (${citiesCount})`);
  console.log("  3. Buscar y agregar ciudad");
  console.log("  4. Eliminar ciudad");
  console.log("  5. Establecer ciudad default");
  console.log(`  8. Ajustes (${unitSymbol})`);
  console.log("  9. Salir");
  console.log("════════════════════════════════════════");
}

export function printWeatherCard(weather: CityWeather, isDefault: boolean = false): void {
  const { icon, text } = getWeatherDescription(weather.weatherCode);
  const cityTitle = formatCityName(weather.city);

  console.log("\n┌────────────────────────────────────────");
  console.log(`│ 📍 Ciudad: ${cityTitle}${isDefault ? " (Default)" : ""}`);
  console.log(`│ 🌡️  Temperatura: ${weather.temperature} ${weather.unit}`);
  console.log(`│ ${icon} Estado: ${text}`);
  console.log(`│ 🕒 Hora del reporte: ${weather.time.replace("T", " ")}`);
  console.log("└────────────────────────────────────────\n");
}

export function printAllWeather(weatherList: CityWeather[], defaultCityId?: number): void {
  if (weatherList.length === 0) {
    console.log("\nNo hay ciudades registradas para mostrar.");
    return;
  }

  console.log("\n────────────────────────────────────────────────────────────────────────");
  console.log(
    `${"Ciudad".padEnd(28)} | ${"Temp".padEnd(8)} | ${"Estado".padEnd(20)} | Def`
  );
  console.log("────────────────────────────────────────────────────────────────────────");

  for (const w of weatherList) {
    const isDefault = w.city.id === defaultCityId ? " ⭐" : "";
    const { icon, text } = getWeatherDescription(w.weatherCode);
    const label = `${icon} ${text}`;
    const name = formatCityName(w.city);
    const truncatedName = name.length > 27 ? `${name.substring(0, 24)}...` : name;
    const tempStr = `${w.temperature} ${w.unit}`;

    console.log(
      `${truncatedName.padEnd(28)} | ${tempStr.padEnd(8)} | ${label.padEnd(20)} |${isDefault}`
    );
  }
  console.log("────────────────────────────────────────────────────────────────────────\n");
}
