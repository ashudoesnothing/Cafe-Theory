import { create } from 'zustand';
import { cartApi } from '../services/api';
import type { CartData } from '../types';

interface CartState {
  cart: CartData | null;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  updateItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  resetLocalCart: () => void;
}

const emptyCart: CartData = {
  items: [],
  subtotal: 0,
  tax: 0,
  total: 0,
  itemCount: 0,
};

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,
  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const cart = await cartApi.get();
      set({ cart, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },
  addItem: async (productId, quantity = 1) => {
    const cart = await cartApi.addItem(productId, quantity);
    set({ cart });
  },
  updateItem: async (itemId, quantity) => {
    const cart = await cartApi.updateItem(itemId, quantity);
    set({ cart });
  },
  removeItem: async (itemId) => {
    const cart = await cartApi.removeItem(itemId);
    set({ cart });
  },
  clearCart: async () => {
    await cartApi.clear();
    set({ cart: emptyCart });
  },
  resetLocalCart: () => set({ cart: emptyCart }),
}));
