import { create } from 'zustand';
import { authApi } from '../services/api';
import type { Customer } from '../types';

interface AuthState {
  customer: Customer | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setCustomer: (customer: Customer) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  customer: null,
  isAuthenticated: false,
  isLoading: true,
  login: async (email, password) => {
    const customer = await authApi.login({ email, password });
    set({ customer, isAuthenticated: true });
  },
  register: async (data) => {
    const customer = await authApi.register(data);
    set({ customer, isAuthenticated: true });
  },
  logout: async () => {
    await authApi.logout();
    set({ customer: null, isAuthenticated: false });
  },
  checkAuth: async () => {
    try {
      const customer = await authApi.me();
      set({ customer, isAuthenticated: true, isLoading: false });
    } catch {
      set({ customer: null, isAuthenticated: false, isLoading: false });
    }
  },
  setCustomer: (customer) => set({ customer }),
}));
