import { useState } from 'react';

import type { SearchRequest, Units } from '../types';

interface SearchFormProps {
  onSearch: (request: SearchRequest) => void;
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const trimmedCity = city.trim();
        if (!trimmedCity) {
          return;
        }
        onSearch({
          city: trimmedCity,
          units,
        });
      }}
    >
      <label htmlFor="city">City</label>
      <input
        id="city"
        name="city"
        type="search"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />
      <label htmlFor="units">Units</label>
      <select
        id="units"
        name="units"
        value={units}
        onChange={(event) => {
          const nextUnits = event.target.value;
          if (nextUnits === 'metric' || nextUnits === 'imperial') {
            setUnits(nextUnits);
          }
        }}
      >
        <option value="metric">Metric</option>
        <option value="imperial">Imperial</option>
      </select>
      <button type="submit">Search</button>
    </form>
  );
}
