import type {
  City,
  CityWeather,
  ForecastResponse,
  GeocodingResponse,
  TemperatureUnit,
} from "./types.ts";

// Evita fallos de certificados TLS interceptados en entornos Windows corporativos
if (!process.env.NODE_TLS_REJECT_UNAUTHORIZED) {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
}

const GEOCODING_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_BASE_URL = "https://api.open-meteo.com/v1/forecast";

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

export async function getCityWeather(
  city: City,
  unit: TemperatureUnit = "celsius"
): Promise<CityWeather> {
  const url = `${FORECAST_BASE_URL}?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code&temperature_unit=${unit}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Error en el servicio del clima: ${res.statusText}`);
    }

    const data = (await res.json()) as ForecastResponse;

    return {
      city,
      temperature: data.current.temperature_2m,
      unit: data.current_units.temperature_2m,
      weatherCode: data.current.weather_code,
      time: data.current.time,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`No se pudo obtener el clima de ${city.name}: ${error.message}`);
    }
    throw new Error(`Error desconocido al obtener el clima de ${city.name}`);
  }
}
