import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';

import { useCartStore } from '../stores/cart-store';
import { ProductCard } from './ProductCard';

test('updates the visible cart quantity and removes the item', async () => {
  useCartStore.setState({ items: {} });
  const user = userEvent.setup();

  render(
    <ProductCard
      product={{
        id: 1,
        title: 'Backpack',
        price: 20,
        description: 'A small backpack',
        category: 'bags',
        image: 'backpack.jpg',
        rating: { rate: 4, count: 10 },
      }}
    />,
  );

  const addButton = screen.getByRole('button', { name: 'Add to cart' });
  await user.click(addButton);
  await user.click(addButton);

  expect(screen.getByText('In cart: 2')).toBeTruthy();

  await user.click(screen.getByRole('button', { name: 'Remove' }));

  expect(screen.queryByText('In cart: 2')).toBeNull();
});
