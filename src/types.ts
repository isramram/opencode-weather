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

export interface DailyUnits {
  time: string;
  weather_code: string;
  temperature_2m_max: string;
  temperature_2m_min: string;
}

export interface DailyData {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}

export interface DailyForecastResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  daily_units: DailyUnits;
  daily: DailyData;
}

export interface DayForecast {
  date: string;
  dayName: string;
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
}

export interface CityDailyForecast {
  city: City;
  unit: string;
  days: DayForecast[];
}
