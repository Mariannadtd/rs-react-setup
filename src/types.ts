export type Units = 'metric' | 'imperial';

export interface SearchRequest {
  city: string;
  units: Units;
}

export interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface CurrentWeatherResponse {
  current?: {
    time: string;
    temperature_2m: number;
    weather_code: number;
  };
}

export interface WeatherResult {
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  temperature: number;
  code: number;
  fetchedAt: number;
}

export type WeatherState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: WeatherResult }
  | { status: 'error'; message: string };

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: {
    tempC: number;
    code: number;
    fetchedAt: number;
  };
  status: Status;
  error?: string;
}
