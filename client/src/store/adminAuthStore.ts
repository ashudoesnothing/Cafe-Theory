import { create } from 'zustand';
import { adminApi } from '../services/adminApi';
import type { Customer } from '../types';

interface AdminAuthState {
  admin: Customer | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAdminAuthStore = create<AdminAuthState>((set) => ({
  admin: null,
  isAuthenticated: false,
  isLoading: true,
  login: async (email, password) => {
    const admin = await adminApi.login({ email, password });
    set({ admin, isAuthenticated: true });
  },
  logout: async () => {
    await adminApi.logout();
    set({ admin: null, isAuthenticated: false });
  },
  checkAuth: async () => {
    try {
      const admin = await adminApi.me();
      set({ admin, isAuthenticated: true, isLoading: false });
    } catch {
      set({ admin: null, isAuthenticated: false, isLoading: false });
    }
  },
}));
