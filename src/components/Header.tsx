import { NavLink } from 'react-router';

export function Header() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/characters?page=1">
        Portal Catalog
      </NavLink>

      <nav className="main-navigation" aria-label="Main navigation">
        <ul>
          <li>
            <NavLink className="nav-link" to="/characters?page=1">
              Characters
            </NavLink>
          </li>
          <li>
            <NavLink className="nav-link" to="/about">
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
