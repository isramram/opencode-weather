import { resolve } from "node:path";
import type { AppConfig } from "../types/index.ts";

export const CONFIG_PATH = resolve(process.cwd(), "weather-config.json");

export const DEFAULT_CONFIG: AppConfig = {
  unit: "celsius",
  cities: [],
};

