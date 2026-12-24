/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { useContext, useEffect } from 'react';
import { ThemeContext } from './context/ThemeContext';
import { ProductCard } from './components/ProductCard';
import { useProductsStore } from './stores/products-store';
import './App.css';

export function App() {
  const themeContext = useContext(ThemeContext);
  const products = useProductsStore((state) => state.products);
  const status = useProductsStore((state) => state.status);
  const error = useProductsStore((state) => state.error);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);

  useEffect(() => {
    if (status === 'idle') {
      void fetchProducts();
    }
  }, [fetchProducts, status]);

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Mini-shop — start here</h1>
        {themeContext && (
          <button className="theme-toggle" type="button" onClick={themeContext.toggleTheme}>
            {themeContext.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          </button>
        )}
      </header>

      {(status === 'idle' || status === 'loading') && (
        <p className="app__message">Loading products...</p>
      )}

      {status === 'error' && (
        <p className="app__message app__message--error" role="alert">
          {error ?? 'Failed to load products'}
        </p>
      )}

      {status === 'success' && (
        <section className="product-grid" aria-label="Products">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </main>
  );
}
