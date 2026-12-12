import { CurrentWeather } from './components/CurrentWeather';
import { SearchForm } from './components/SearchForm';
import { useWeather } from './hooks/useWeather';

export function App() {
  const { weatherState, search } = useWeather();
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchForm onSearch={search} />
      <CurrentWeather weatherState={weatherState} />
      <section>
        <h2>Saved locations</h2>
        <p>No saved locations yet.</p>
      </section>
    </main>
  );
}
