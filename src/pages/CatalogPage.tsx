import { Outlet, useSearchParams } from 'react-router';
import { Card } from '../components/Card';
import { useCharacters } from '../hooks/useCharacters';
import { SearchForm } from '../components/SearchForm';

export function CatalogPage() {
  const [searchParams] = useSearchParams();

  const pageValue = Number(searchParams.get('page') ?? '1');
  const page = Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1;
  const search = searchParams.get('search') ?? '';

  const { characters, isLoading, error } = useCharacters(page, search);

  return (
    <main>
      <SearchForm key={search} initialSearch={search} />

      {isLoading && <p>Loading characters...</p>}

      {error && <p role="alert">{error}</p>}

      {!isLoading && !error && (
        <section className="character-grid" aria-label="Character list">
          {characters.map((item) => (
            <Card character={item} key={item.id} />
          ))}
        </section>
      )}

      <div className="pagination" aria-label="Pagination">
        <button className="pagination-button" type="button" disabled>
          Previous
        </button>
        <span className="page-number">Page {page}</span>
        <button className="pagination-button" type="button">
          Next
        </button>
      </div>

      <Outlet />
    </main>
  );
}
