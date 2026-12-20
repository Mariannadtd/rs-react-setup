import { Outlet } from 'react-router';
import { Header } from './Header';

export function Layout() {
  return (
    <div className="app-shell">
      <Header />

      <div className="page-container">
        <Outlet />
      </div>
    </div>
  );
}
