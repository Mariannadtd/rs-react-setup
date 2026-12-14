import { CurrentWeather } from './components/CurrentWeather';
import { SearchForm } from './components/SearchForm';
import { useWeather } from './hooks/useWeather';
import { SavedLocations } from './components/SavedLocations';
import { useSavedLocations } from './hooks/useSavedLocations';
import { ErrorTestButton } from './components/ErrorTestButton';

export function App() {
  const { weatherState, search } = useWeather();
  const { locations, save, remove, refetch, isRefetching } = useSavedLocations();

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <ErrorTestButton />
      <SearchForm onSearch={search} />
      <CurrentWeather weatherState={weatherState} onSave={save} />
      <SavedLocations
        locations={locations}
        onRemove={remove}
        onRefetch={refetch}
        isRefetching={isRefetching}
      />
    </main>
  );
}
