import { create } from 'zustand';
import { favoritesApi } from '../services/api';

interface FavoriteState {
  favoriteIds: string[];
  fetchFavorites: () => Promise<void>;
  toggleFavorite: (productId: string) => Promise<boolean>;
  resetFavorites: () => void;
}

export const useFavoriteStore = create<FavoriteState>((set) => ({
  favoriteIds: [],
  fetchFavorites: async () => {
    try {
      const ids = await favoritesApi.getAll();
      set({ favoriteIds: ids });
    } catch {
      // Ignore if unauthenticated
    }
  },
  toggleFavorite: async (productId: string) => {
    const res = await favoritesApi.toggle(productId);
    set({ favoriteIds: res.productIds });
    return res.favorited;
  },
  resetFavorites: () => set({ favoriteIds: [] }),
}));
