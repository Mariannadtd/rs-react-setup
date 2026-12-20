import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router';

interface SearchFormProps {
  initialSearch: string;
}

export function SearchForm({ initialSearch }: SearchFormProps) {
  const [value, setValue] = useState(initialSearch);
  const [searchParams, setSearchParams] = useSearchParams();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextParams = new URLSearchParams(searchParams);
    const trimmedValue = value.trim();

    nextParams.set('page', '1');

    if (trimmedValue) {
      nextParams.set('search', trimmedValue);
    } else {
      nextParams.delete('search');
    }

    setSearchParams(nextParams);
  }

  return (
    <section className="catalog-hero">
      <p className="eyebrow">Interdimensional database</p>
      <h1 className="catalog-title">Explore the multiverse</h1>
      <p className="catalog-description">
        Search the character database and open a character to see more details.
      </p>

      <form className="search-controls" onSubmit={handleSubmit}>
        <input
          className="search-input"
          type="search"
          name="search"
          aria-label="Search characters"
          placeholder="Search characters..."
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button className="primary-button" type="submit">
          Search
        </button>
      </form>
    </section>
  );
}
