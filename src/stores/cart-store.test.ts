import { expect, test } from 'vitest';

import type { Product } from '../types/product';
import { useCartStore } from './cart-store';

test('adds the same product twice and removes it', () => {
  const product: Product = {
    id: 1,
    title: 'Backpack',
    price: 20,
    description: 'A small backpack',
    category: 'bags',
    image: 'backpack.jpg',
    rating: { rate: 4, count: 10 },
  };

  useCartStore.setState({ items: {} });

  useCartStore.getState().addItem(product);
  useCartStore.getState().addItem(product);
  expect(useCartStore.getState().items[product.id]?.quantity).toBe(2);

  useCartStore.getState().removeItem(product.id);
  expect(useCartStore.getState().items[product.id]).toBeUndefined();
});
