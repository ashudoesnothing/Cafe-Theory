import type { ApiResponse, Category, Customer, Order, Product } from '../types';
import type {
  AdminDashboardData,
  DateRangePreset,
  TrendGranularity,
} from '../types/admin';

async function fetchAdmin<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`/api/admin${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  });
  const payload = (await res.json()) as ApiResponse<T>;
  if (!res.ok || !payload.success) {
    throw new Error(payload.message || 'Failed to load admin data');
  }
  return payload.data as T;
}

export interface ProductProfitabilityItem {
  productName: string;
  units: number;
  revenue: number;
  cogs: number;
  grossProfit: number;
  marginPercent: number;
}

export interface AdminAnalyticsData {
  totalOrders: number;
  totalCustomers: number;
  totalRevenue: number;
  totalTax: number;
  categoryBreakdown: Array<{ name: string; revenue: number; units: number }>;
  orderTypeSplit: Array<{ type: string; count: number; revenue: number }>;
  paymentMethodSplit: Array<{ method: string; count: number; revenue: number }>;
  mostProfitableProducts: ProductProfitabilityItem[];
  highestMarginProducts: ProductProfitabilityItem[];
  highVolumeLowMargin: ProductProfitabilityItem[];
}

export interface IngredientItem {
  id: string;
  name: string;
  unit: string;
  availableQty: number;
  minStockLevel: number;
  dailyUsage: number;
  createdAt: string;
  updatedAt: string;
}

export const adminApi = {
  login: (data: { email: string; password: string }) =>
    fetchAdmin<Customer>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  logout: () => fetchAdmin<void>('/auth/logout', { method: 'POST' }),
  me: () => fetchAdmin<Customer>('/auth/me'),
  getDashboard: (params: {
    range: DateRangePreset;
    granularity: TrendGranularity;
    startDate?: string;
    endDate?: string;
  }) => {
    const q = new URLSearchParams();
    q.set('range', params.range);
    q.set('granularity', params.granularity);
    if (params.range === 'custom' && params.startDate && params.endDate) {
      q.set('startDate', params.startDate);
      q.set('endDate', params.endDate);
    }
    return fetchAdmin<AdminDashboardData>(`/dashboard?${q.toString()}`);
  },
  getOrders: () => fetchAdmin<Order[]>('/orders'),
  getOrderById: (id: string) => fetchAdmin<Order>(`/orders/${id}`),
  updateOrderStatus: (
    id: string,
    data: { status?: string; paymentStatus?: string; note?: string }
  ) =>
    fetchAdmin<Order>(`/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  getProducts: () =>
    fetchAdmin<{ products: Product[]; categories: Category[] }>('/products'),
  createProduct: (data: {
    name: string;
    description?: string;
    price: number;
    categoryId: string;
    image?: string;
    isAvailable?: boolean;
    isFeatured?: boolean;
  }) =>
    fetchAdmin<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateProduct: (
    id: string,
    data: { isAvailable?: boolean; isFeatured?: boolean; price?: number }
  ) =>
    fetchAdmin<Product>(`/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  getAnalytics: () => fetchAdmin<AdminAnalyticsData>('/analytics'),
  getIngredients: () => fetchAdmin<IngredientItem[]>('/ingredients'),
  createIngredient: (data: {
    name: string;
    unit: string;
    availableQty: number;
    minStockLevel: number;
    dailyUsage?: number;
  }) =>
    fetchAdmin<IngredientItem>('/ingredients', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateIngredient: (
    id: string,
    data: { availableQty?: number; minStockLevel?: number; dailyUsage?: number }
  ) =>
    fetchAdmin<IngredientItem>(`/ingredients/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  deleteIngredient: (id: string) =>
    fetchAdmin<void>(`/ingredients/${id}`, { method: 'DELETE' }),
};
