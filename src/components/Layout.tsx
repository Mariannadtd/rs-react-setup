import { NavLink, Outlet } from 'react-router';

export function Layout() {
  return (
    <>
      <header>
        <p>Character Catalog</p>

        <nav aria-label="Main navigation">
          <ul>
            <li>
              <NavLink to="/characters?page=1">Characters</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <Outlet />
    </>
  );
}
