import { savedLocationsReducer } from '../reducers/savedLocationsReducer';
import type { SavedLocation, WeatherResult } from '../types';
import { useLocalStorage } from './useLocalStorage';
import { useSavedLocationRefetch } from './useSavedLocationRefetch';

function createSavedLocation(result: WeatherResult): SavedLocation {
  const tempC =
    result.units === 'metric' ? result.temperature : ((result.temperature - 32) * 5) / 9;

  return {
    id: crypto.randomUUID(),
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    units: result.units,
    weather: {
      tempC,
      code: result.code,
      fetchedAt: result.fetchedAt,
    },
    status: 'success',
  };
}

export function useSavedLocations() {
  const [locations, dispatch] = useLocalStorage(
    'weather-dashboard:saved-locations',
    savedLocationsReducer,
    [],
  );
  const { refetch, isRefetching } = useSavedLocationRefetch(locations, dispatch);

  function save(result: WeatherResult) {
    dispatch({
      type: 'ADD',
      location: createSavedLocation(result),
    });
  }

  function remove(id: string) {
    dispatch({ type: 'REMOVE', id });
  }

  return {
    locations,
    save,
    remove,
    refetch,
    isRefetching,
  };
}
