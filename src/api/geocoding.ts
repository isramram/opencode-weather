import type { City, GeocodingResponse } from "../types/index.ts";

const GEOCODING_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function searchCities(query: string, count: number = 5): Promise<City[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const url = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(trimmed)}&count=${count}&language=es&format=json`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Error en el servicio de geocodificación: ${res.statusText}`);
    }

    const data = (await res.json()) as GeocodingResponse;
    if (!data.results || data.results.length === 0) {
      return [];
    }

    return data.results.map((item) => ({
      id: item.id,
      name: item.name,
      latitude: item.latitude,
      longitude: item.longitude,
      country: item.country,
      admin1: item.admin1,
    }));
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`No se pudo buscar la ciudad: ${error.message}`);
    }
    throw new Error("Error desconocido al buscar la ciudad");
  }
}

