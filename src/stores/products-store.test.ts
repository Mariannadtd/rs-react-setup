import { afterEach, expect, test, vi } from 'vitest';

import { useProductsStore } from './products-store';

afterEach(() => {
  vi.unstubAllGlobals();
  useProductsStore.setState({ products: [], status: 'idle', error: null });
});

test('saves products after a successful request', async () => {
  const products = [
    {
      id: 1,
      title: 'Backpack',
      price: 20,
      description: 'A small backpack',
      category: 'bags',
      image: 'backpack.jpg',
      rating: { rate: 4, count: 10 },
    },
  ];

  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(products))));

  await useProductsStore.getState().fetchProducts();

  expect(useProductsStore.getState().status).toBe('success');
  expect(useProductsStore.getState().products).toEqual(products);
});

test('sets an error when the server returns HTTP 500', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })));

  await useProductsStore.getState().fetchProducts();

  const { status, error } = useProductsStore.getState();

  expect(status).toBe('error');
  expect(error).toBe('Failed to load products: 500');
});
