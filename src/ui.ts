import { c } from "./colors.ts";
import type { City, CityDailyForecast, CityWeather, TemperatureUnit } from "./types.ts";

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

export function printWeatherCard(weather: CityWeather, isDefault: boolean = false): void {
  const { icon, text } = getWeatherDescription(weather.weatherCode);
  const cityTitle = formatCityName(weather.city);

  console.log("\n" + c.cyan("┌────────────────────────────────────────"));
  console.log(c.cyan("│ ") + `📍 Ciudad: ${cityTitle}${isDefault ? " (Default)" : ""}`);
  console.log(c.cyan("│ ") + `🌡️  Temperatura: ${c.boldYellow(`${weather.temperature} ${weather.unit}`)}`);
  console.log(c.cyan("│ ") + `${icon} Estado: ${text}`);
  console.log(c.cyan("│ ") + `🕒 Hora del reporte: ${weather.time.replace("T", " ")}`);
  console.log(c.cyan("└────────────────────────────────────────\n"));
}

export function printAllWeather(weatherList: CityWeather[], defaultCityId?: number): void {
  if (weatherList.length === 0) {
    console.log("\nNo hay ciudades registradas para mostrar.");
    return;
  }

  console.log("\n" + c.cyan("────────────────────────────────────────────────────────────────────────"));
  console.log(
    `${"Ciudad".padEnd(28)} | ${"Temp".padEnd(8)} | ${"Estado".padEnd(20)} | Def`
  );
  console.log(c.cyan("────────────────────────────────────────────────────────────────────────"));

  for (const w of weatherList) {
    const isDefault = w.city.id === defaultCityId ? " ⭐" : "";
    const { icon, text } = getWeatherDescription(w.weatherCode);
    const label = `${icon} ${text}`;
    const name = formatCityName(w.city);
    const truncatedName = name.length > 27 ? `${name.substring(0, 24)}...` : name;
    const tempStr = `${w.temperature} ${w.unit}`;

    console.log(
      `${truncatedName.padEnd(28)} | ${c.yellow(tempStr.padEnd(8))} | ${label.padEnd(20)} |${isDefault}`
    );
  }
  console.log(c.cyan("────────────────────────────────────────────────────────────────────────\n"));
}

export function printDailyForecast(forecast: CityDailyForecast): void {
  const cityTitle = formatCityName(forecast.city);

  console.log("\n" + c.cyan("┌────────────────────────────────────────────────────────────────────────"));
  console.log(c.cyan("│ ") + c.boldCyan(`📅 Pronóstico de 7 días: ${cityTitle}`));
  console.log(c.cyan("├────────────┬─────────────┬───────────────────────────┬─────────────────"));
  console.log(
    c.cyan("│ ") +
      "Fecha".padEnd(10) +
      c.cyan(" │ ") +
      "Día".padEnd(11) +
      c.cyan(" │ ") +
      "Estado".padEnd(25) +
      c.cyan(" │ ") +
      "Mín / Máx"
  );
  console.log(c.cyan("├────────────┼─────────────┼───────────────────────────┼─────────────────"));

  for (const day of forecast.days) {
    const { icon, text } = getWeatherDescription(day.weatherCode);
    const label = `${icon} ${text}`;
    const truncatedLabel = label.length > 24 ? `${label.substring(0, 21)}...` : label;
    const tempRange = `${day.minTemp} / ${day.maxTemp} ${forecast.unit}`;

    console.log(
      c.cyan("│ ") +
        day.date.padEnd(10) +
        c.cyan(" │ ") +
        day.dayName.padEnd(11) +
        c.cyan(" │ ") +
        truncatedLabel.padEnd(25) +
        c.cyan(" │ ") +
        c.yellow(tempRange)
    );
  }
  console.log(c.cyan("└────────────┴─────────────┴───────────────────────────┴─────────────────\n"));
}
