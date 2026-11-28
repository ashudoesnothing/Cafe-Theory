import type { ApiResponse, Order } from '../types';
import type {
  AdminDashboardData,
  DateRangePreset,
  TrendGranularity,
} from '../types/admin';

async function fetchAdmin<T>(endpoint: string): Promise<T> {
  const res = await fetch(`/api/admin${endpoint}`, {
    credentials: 'include',
  });
  const payload = (await res.json()) as ApiResponse<T>;
  if (!res.ok || !payload.success) {
    throw new Error(payload.message || 'Failed to load admin data');
  }
  return payload.data as T;
}

export const adminApi = {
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
};
