import { Outlet, useSearchParams } from 'react-router';
import { Card } from '../components/Card';
import { Pagination } from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';
import { SearchForm } from '../components/SearchForm';

export function CatalogPage() {
  const [searchParams] = useSearchParams();

  const pageValue = Number(searchParams.get('page') ?? '1');
  const page = Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1;
  const search = searchParams.get('search') ?? '';
  const { characters, info, isLoading, error } = useCharacters(page, search);

  return (
    <main className="catalog-page">
      <SearchForm key={search} initialSearch={search} />

      {isLoading && <p>Loading characters...</p>}

      {error && <p role="alert">{error}</p>}

      {!isLoading && !error && (
        <>
          <section className="character-grid" aria-label="Character list">
            {characters.map((item) => (
              <Card character={item} key={item.id} />
            ))}
          </section>

          {info && <Pagination currentPage={page} totalPages={info.pages} />}
        </>
      )}

      <Outlet />
    </main>
  );
}
