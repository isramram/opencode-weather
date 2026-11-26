import type { AppConfig, City } from "../types/index.ts";

export function getDefaultCity(config: AppConfig): City | undefined {
  if (!config.defaultCityId) return undefined;
  return config.cities.find((c) => c.id === config.defaultCityId);
}

