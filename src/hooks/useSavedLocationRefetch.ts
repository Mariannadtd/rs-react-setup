import { useEffect, useState, type Dispatch } from 'react';

import { findCurrentWeather } from '../api/weather';
import type { SavedLocationsAction } from '../reducers/savedLocationsReducer';
import type { SavedLocation } from '../types';

async function loadRefetchAction(target: SavedLocation): Promise<SavedLocationsAction> {
  try {
    const result = await findCurrentWeather(target, target.units);
    const tempC =
      result.units === 'metric' ? result.temperature : ((result.temperature - 32) * 5) / 9;

    return {
      type: 'REFETCH_SUCCESS',
      id: target.id,
      weather: {
        tempC,
        code: result.code,
        fetchedAt: result.fetchedAt,
      },
    };
  } catch (error) {
    return {
      type: 'REFETCH_ERROR',
      id: target.id,
      error: error instanceof Error ? error.message : 'Unexpected weather error.',
    };
  }
}

export function useSavedLocationRefetch(
  locations: SavedLocation[],
  dispatch: Dispatch<SavedLocationsAction>,
) {
  const [target, setTarget] = useState<SavedLocation | null>(null);

  function refetch(id: string) {
    if (target) {
      return;
    }

    const location = locations.find((item) => item.id === id);

    if (!location) {
      return;
    }

    dispatch({ type: 'REFETCH_START', id });
    setTarget(location);
  }

  useEffect(() => {
    if (!target) {
      return;
    }

    let ignore = false;

    void loadRefetchAction(target).then((action) => {
      if (!ignore) {
        dispatch(action);
        setTarget(null);
      }
    });

    return () => {
      ignore = true;
    };
  }, [target, dispatch]);

  return {
    refetch,
    isRefetching: target !== null,
  };
}
