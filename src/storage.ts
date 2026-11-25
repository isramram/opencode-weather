import { resolve } from "node:path";
import type { AppConfig, City } from "./types.ts";

const CONFIG_PATH = resolve(process.cwd(), "weather-config.json");

const DEFAULT_CONFIG: AppConfig = {
  unit: "celsius",
  cities: [],
};

export async function loadConfig(): Promise<AppConfig> {
  try {
    const file = Bun.file(CONFIG_PATH);
    const exists = await file.exists();
    if (!exists) {
      return { ...DEFAULT_CONFIG };
    }
    const text = await file.text();
    const data = JSON.parse(text) as Partial<AppConfig>;

    return {
      defaultCityId: data.defaultCityId,
      unit: data.unit === "fahrenheit" ? "fahrenheit" : "celsius",
      cities: Array.isArray(data.cities) ? data.cities : [],
    };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}

export async function saveConfig(config: AppConfig): Promise<void> {
  const json = JSON.stringify(config, null, 2);
  await Bun.write(CONFIG_PATH, json);
}

export function getDefaultCity(config: AppConfig): City | undefined {
  if (!config.defaultCityId) return undefined;
  return config.cities.find((c) => c.id === config.defaultCityId);
}
