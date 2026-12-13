import type { SavedLocation } from '../types';

export type SavedLocationsAction =
  | { type: 'ADD'; location: SavedLocation }
  | { type: 'REMOVE'; id: string }
  | { type: 'REFETCH_START'; id: string }
  | {
      type: 'REFETCH_SUCCESS';
      id: string;
      weather: {
        tempC: number;
        code: number;
        fetchedAt: number;
      };
    }
  | { type: 'REFETCH_ERROR'; id: string; error: string };

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD':
      return [...state, action.location];

    case 'REMOVE':
      return state.filter((location) => location.id !== action.id);

    case 'REFETCH_START':
      return state.map((location) =>
        location.id === action.id
          ? {
              ...location,
              status: 'loading',
              error: undefined,
            }
          : location,
      );

    case 'REFETCH_SUCCESS':
      return state.map((location) =>
        location.id === action.id
          ? {
              ...location,
              status: 'success',
              weather: action.weather,
              error: undefined,
            }
          : location,
      );

    case 'REFETCH_ERROR':
      return state.map((location) =>
        location.id === action.id
          ? {
              ...location,
              status: 'error',
              error: action.error,
            }
          : location,
      );

    default:
      return state;
  }
}
