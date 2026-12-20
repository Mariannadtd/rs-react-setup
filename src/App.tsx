/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { Link, Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { CatalogPage } from './pages/CatalogPage';
import { CharacterDetails } from './components/CharacterDetails';

function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <p>Information about the author will be displayed here.</p>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main>
      <h1>404 — Page not found</h1>
      <p>The requested page does not exist.</p>
      <Link to="/characters?page=1">Return to the character catalog</Link>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/characters?page=1" replace />} />

        <Route path="characters" element={<CatalogPage />}>
          <Route path=":characterId" element={<CharacterDetails />} />
        </Route>

        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
