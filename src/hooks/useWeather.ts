import { useEffect, useState } from 'react';

import { loadWeather } from '../api/weather';
import type { SearchRequest, WeatherState } from '../types';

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
