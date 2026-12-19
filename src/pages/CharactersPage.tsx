import { Outlet } from 'react-router';
import { Card } from '../components/Card';
import type { Character } from '../types/character';

const previewCharacters: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  },
  {
    id: 2,
    name: 'Morty Smith',
    status: 'Alive',
    species: 'Human',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  },
  {
    id: 3,
    name: 'Summer Smith',
    status: 'Alive',
    species: 'Human',
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
  },
];

export function CharactersPage() {
  return (
    <main>
      <section className="catalog-hero">
        <p className="eyebrow">Interdimensional database</p>
        <h1 className="catalog-title">Explore the multiverse</h1>
        <p className="catalog-description">
          Search the character database and open a character to see more details.
        </p>

        <div className="search-controls">
          <input
            className="search-input"
            type="search"
            aria-label="Search characters"
            placeholder="Search characters..."
          />
          <button className="primary-button" type="button">
            Search
          </button>
        </div>
      </section>

      <section className="character-grid" aria-label="Character preview">
        {previewCharacters.map((item) => (
          <Card character={item} key={item.id} />
        ))}
      </section>

      <div className="pagination" aria-label="Pagination">
        <button className="pagination-button" type="button" disabled>
          Previous
        </button>
        <span className="page-number">Page 1</span>
        <button className="pagination-button" type="button">
          Next
        </button>
      </div>

      <Outlet />
    </main>
  );
}
