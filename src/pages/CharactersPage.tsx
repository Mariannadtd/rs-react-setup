import { Outlet } from 'react-router';

export function CharactersPage() {
  return (
    <main>
      <h1>Character Catalog</h1>
      <p>The character list will be displayed here.</p>

      <Outlet />
    </main>
  );
}
