import type { SavedLocation } from '../types';
interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
  isRefetching: boolean;
}

export function SavedLocations({
  locations,
  onRemove,
  onRefetch,
  isRefetching,
}: SavedLocationsProps) {
  return (
    <section>
      <h2>Saved locations</h2>
      {locations.length === 0 ? (
        <p>No saved locations yet.</p>
      ) : (
        <ul>
          {locations.map((location) => (
            <li key={location.id}>
              {location.name}
              {location.weather && (
                <span>
                  {' '}
                  {location.units === 'metric'
                    ? location.weather.tempC
                    : (location.weather.tempC * 9) / 5 + 32}
                  {location.units === 'metric' ? ' °C' : ' °F'}
                </span>
              )}

              {location.error && <p role="alert">{location.error}</p>}

              <button type="button" disabled={isRefetching} onClick={() => onRefetch(location.id)}>
                {location.status === 'loading' ? 'Refreshing...' : 'Refetch'}
              </button>
              <button type="button" onClick={() => onRemove(location.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
