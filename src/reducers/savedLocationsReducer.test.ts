import type { SavedLocation } from '../types';
import { savedLocationsReducer } from './savedLocationsReducer';

const location: SavedLocation = {
  id: 'london-1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric',
  weather: {
    tempC: 15,
    code: 1,
    fetchedAt: 1000,
  },
  status: 'success',
};

it('adds and removes a saved location', () => {
  const addedLocations = savedLocationsReducer([], {
    type: 'ADD',
    location,
  });

  expect(addedLocations).toEqual([location]);

  const removedLocations = savedLocationsReducer(addedLocations, {
    type: 'REMOVE',
    id: location.id,
  });

  expect(removedLocations).toEqual([]);
});
it('changes a location from loading to success', () => {
  const loadingLocations = savedLocationsReducer([location], {
    type: 'REFETCH_START',
    id: location.id,
  });

  expect(loadingLocations[0]?.status).toBe('loading');

  const weather = {
    tempC: 18,
    code: 2,
    fetchedAt: 2000,
  };

  const successfulLocations = savedLocationsReducer(loadingLocations, {
    type: 'REFETCH_SUCCESS',
    id: location.id,
    weather,
  });

  expect(successfulLocations[0]).toMatchObject({
    status: 'success',
    weather,
    error: undefined,
  });
});
it('stores an error when refetch fails', () => {
  const failedLocations = savedLocationsReducer([location], {
    type: 'REFETCH_ERROR',
    id: location.id,
    error: 'Weather service is unavailable.',
  });

  expect(failedLocations[0]).toMatchObject({
    status: 'error',
    error: 'Weather service is unavailable.',
  });
});
