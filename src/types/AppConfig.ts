import type { City } from "./City.ts";
import type { TemperatureUnit } from "./Weather.ts";

export interface AppConfig {
  defaultCityId?: number;
  unit: TemperatureUnit;
  cities: City[];
}

