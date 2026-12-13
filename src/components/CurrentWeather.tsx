import type { WeatherResult, WeatherState } from '../types';

interface CurrentWeatherProps {
  weatherState: WeatherState;
  onSave: (result: WeatherResult) => void;
}

export function CurrentWeather({ weatherState, onSave }: CurrentWeatherProps) {
  return (
    <section>
      <h2>Current weather</h2>
      {weatherState.status === 'idle' && <p>Search for a city to see its current weather.</p>}

      {weatherState.status === 'loading' && <p>Loading weather...</p>}

      {weatherState.status === 'error' && <p role="alert">{weatherState.message}</p>}

      {weatherState.status === 'success' && (
        <p>
          {weatherState.data.name}: {weatherState.data.temperature}
          {weatherState.data.units === 'metric' ? ' °C' : ' °F'}
          <button type="button" onClick={() => onSave(weatherState.data)}>
            Save location
          </button>
        </p>
      )}
    </section>
  );
}
