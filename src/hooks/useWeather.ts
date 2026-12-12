import { useEffect, useState } from 'react';

import type {
  CurrentWeatherResponse,
  GeocodingResponse,
  GeocodingResult,
  SearchRequest,
  Units,
  WeatherResult,
  WeatherState,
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

async function findCurrentWeather(location: GeocodingResult, units: Units): Promise<WeatherResult> {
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

async function loadWeather(request: SearchRequest): Promise<WeatherResult> {
  const location = await findCity(request.city);

  return findCurrentWeather(location, request.units);
}

export function useWeather() {
  const [searchRequest, setSearchRequest] = useState<SearchRequest | null>(null);

  const [weatherState, setWeatherState] = useState<WeatherState>({
    status: 'idle',
  });

  function handleSearch(request: SearchRequest) {
    setWeatherState({ status: 'loading' });
    setSearchRequest(request);
  }

  useEffect(() => {
    if (!searchRequest) {
      return;
    }

    const request = searchRequest;
    let ignore = false;

    async function runSearch() {
      try {
        const data = await loadWeather(request);

        if (!ignore) {
          setWeatherState({ status: 'success', data });
        }
      } catch (error) {
        if (!ignore) {
          setWeatherState({
            status: 'error',
            message: error instanceof Error ? error.message : 'Unexpected weather error.',
          });
        }
      }
    }

    void runSearch();

    return () => {
      ignore = true;
    };
  }, [searchRequest]);

  return {
    weatherState,
    search: handleSearch,
  };
}
