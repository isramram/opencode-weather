export type TemperatureUnit = "celsius" | "fahrenheit";

export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string; // Región o estado
}

export interface AppConfig {
  defaultCityId?: number;
  unit: TemperatureUnit;
  cities: City[];
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  country_code?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface CurrentWeatherUnits {
  temperature_2m: string;
  weather_code: string;
}

export interface CurrentWeatherData {
  time: string;
  temperature_2m: number;
  weather_code: number;
}

export interface ForecastResponse {
  latitude: number;
  longitude: number;
  current_units: CurrentWeatherUnits;
  current: CurrentWeatherData;
}

export interface CityWeather {
  city: City;
  temperature: number;
  unit: string;
  weatherCode: number;
  time: string;
}
