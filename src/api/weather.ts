import type {
  City,
  CityDailyForecast,
  CityWeather,
  DailyForecastResponse,
  DayForecast,
  ForecastResponse,
  TemperatureUnit,
} from "../types/index.ts";

// Evita fallos de certificados TLS interceptados en entornos Windows corporativos
if (!process.env.NODE_TLS_REJECT_UNAUTHORIZED) {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
}

const FORECAST_BASE_URL = "https://api.open-meteo.com/v1/forecast";

function getDayName(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return "";
  const date = new Date(year, month - 1, day);
  const dayNames = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  return dayNames[date.getDay()] ?? "";
}

export async function getCityWeather(city: City, unit: TemperatureUnit = "celsius"): Promise<CityWeather> {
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

export async function getCityDailyForecast(city: City, unit: TemperatureUnit = "celsius"): Promise<CityDailyForecast> {
  const url = `${FORECAST_BASE_URL}?latitude=${city.latitude}&longitude=${city.longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto&temperature_unit=${unit}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Error en el servicio del pronóstico: ${res.statusText}`);
    }

    const data = (await res.json()) as DailyForecastResponse;
    const days: DayForecast[] = [];

    const count = Math.min(
      data.daily.time.length,
      data.daily.weather_code.length,
      data.daily.temperature_2m_max.length,
      data.daily.temperature_2m_min.length
    );

    for (let i = 0; i < count; i++) {
      const date = data.daily.time[i] ?? "";
      days.push({
        date,
        dayName: getDayName(date),
        maxTemp: data.daily.temperature_2m_max[i] ?? 0,
        minTemp: data.daily.temperature_2m_min[i] ?? 0,
        weatherCode: data.daily.weather_code[i] ?? 0,
      });
    }

    return {
      city,
      unit: data.daily_units.temperature_2m_max || (unit === "fahrenheit" ? "°F" : "°C"),
      days,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`No se pudo obtener el pronóstico de 7 días para ${city.name}: ${error.message}`);
    }
    throw new Error(`Error desconocido al obtener el pronóstico de 7 días para ${city.name}`);
  }
}

