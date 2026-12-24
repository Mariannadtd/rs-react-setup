import { create } from 'zustand';
import type { Product } from '../types/product';

export type ProductsStatus = 'idle' | 'loading' | 'success' | 'error';

export interface ProductsState {
  products: Product[];
  status: ProductsStatus;
  error: string | null;
  fetchProducts: () => Promise<void>;
}

export const useProductsStore = create<ProductsState>((set) => ({
  products: [],
  status: 'idle',
  error: null,

  fetchProducts: async () => {
    set({
      status: 'loading',
      error: null,
    });

    try {
      const response = await fetch('https://fakestoreapi.com/products');

      if (!response.ok) {
        throw new Error(`Failed to load products: ${response.status}`);
      }

      const products = (await response.json()) as Product[];

      set({
        products,
        status: 'success',
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';

      set({
        status: 'error',
        error: message,
      });
    }
  },
}));
