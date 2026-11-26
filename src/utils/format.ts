import type { City } from "../types/index.ts";

export function formatCityName(city: City): string {
  const parts = [city.name];
  const regionParts = [city.admin1, city.country].filter(Boolean);
  if (regionParts.length > 0) {
    parts.push(`(${regionParts.join(", ")})`);
  }
  return parts.join(" ");
}

