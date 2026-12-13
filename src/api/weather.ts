import type {
  CurrentWeatherResponse,
  GeocodingResponse,
  GeocodingResult,
  SearchRequest,
  Units,
  WeatherResult,
} from '../types';

async function findCity(city: string): Promise<GeocodingResult> {
  const params = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);

  if (!response.ok) {
    throw new Error('Could not search for the city.');
  }

  const data: GeocodingResponse = await response.json();
  const location = data.results?.[0];

  if (!location) {
    throw new Error('City not found.');
  }

  return location;
}

export async function findCurrentWeather(
  location: GeocodingResult,
  units: Units,
): Promise<WeatherResult> {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);

  if (!response.ok) {
    throw new Error('Could not load the current weather.');
  }

  const data: CurrentWeatherResponse = await response.json();

  if (!data.current) {
    throw new Error('Current weather is unavailable.');
  }

  return {
    name: location.name,
    latitude: location.latitude,
    longitude: location.longitude,
    units,
    temperature: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}

export async function loadWeather(request: SearchRequest): Promise<WeatherResult> {
  const location = await findCity(request.city);

  return findCurrentWeather(location, request.units);
}
