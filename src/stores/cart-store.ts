import { create } from 'zustand';

import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';

interface CartState {
  items: Partial<Record<Product['id'], CartItem>>;
  addItem: (product: Product) => void;
  removeItem: (productId: Product['id']) => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: {},
  addItem: (product) => {
    set((state) => {
      const existing = state.items[product.id];

      const item = existing
        ? { ...existing, quantity: existing.quantity + 1 }
        : { product, quantity: 1 };

      return {
        items: {
          ...state.items,
          [product.id]: item,
        },
      };
    });
  },
  removeItem: (productId) => {
    set((state) => {
      if (!state.items[productId]) {
        return state;
      }

      const items = { ...state.items };
      delete items[productId];

      return { items };
    });
  },
}));
