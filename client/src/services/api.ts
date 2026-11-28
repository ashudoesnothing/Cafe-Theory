import type {
  ApiResponse,
  CartData,
  Category,
  Customer,
  Offer,
  Order,
  Product,
} from '../types';

const API_BASE = '/api';

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public errors?: Record<string, string[]>
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  });

  const payload = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !payload.success) {
    throw new ApiError(
      payload.message || 'Something went wrong',
      response.status,
      payload.errors
    );
  }

  return payload.data as T;
}

export const authApi = {
  register: (data: { name: string; email: string; password: string; phone?: string }) =>
    fetchApi<Customer>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  login: (data: { email: string; password: string }) =>
    fetchApi<Customer>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  logout: () => fetchApi<void>('/auth/logout', { method: 'POST' }),
  me: () => fetchApi<Customer>('/auth/me'),
};

export const productApi = {
  getAll: (params?: { search?: string; category?: string }) => {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.category) query.set('category', params.category);
    const qs = query.toString();
    return fetchApi<Product[]>(`/products${qs ? `?${qs}` : ''}`);
  },
  getById: (id: string) => fetchApi<Product>(`/products/${id}`),
  getFeatured: () => fetchApi<Product[]>('/products/featured'),
  getCategories: () => fetchApi<Category[]>('/categories'),
};

export const offerApi = {
  getAll: () => fetchApi<Offer[]>('/offers'),
  getById: (id: string) => fetchApi<Offer>(`/offers/${id}`),
};

export const cartApi = {
  get: () => fetchApi<CartData>('/cart'),
  addItem: (productId: string, quantity = 1) =>
    fetchApi<CartData>('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    }),
  updateItem: (itemId: string, quantity: number) =>
    fetchApi<CartData>(`/cart/items/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    }),
  removeItem: (itemId: string) =>
    fetchApi<CartData>(`/cart/items/${itemId}`, { method: 'DELETE' }),
  clear: () => fetchApi<void>('/cart', { method: 'DELETE' }),
};

export const orderApi = {
  create: (data: {
    orderType: string;
    paymentMethod: string;
    customerName: string;
    customerEmail: string;
    customerPhone?: string;
  }) =>
    fetchApi<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getAll: () => fetchApi<Order[]>('/orders'),
  getById: (id: string) => fetchApi<Order>(`/orders/${id}`),
  reorder: (id: string) =>
    fetchApi<{ added: number; unavailable: string[] }>(`/orders/${id}/reorder`, {
      method: 'POST',
    }),
};

export const profileApi = {
  get: () => fetchApi<Customer>('/profile'),
  update: (data: { name?: string; phone?: string }) =>
    fetchApi<Customer>('/profile', {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    fetchApi<void>('/profile/password', {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};

export const favoritesApi = {
  getAll: () => fetchApi<string[]>('/favorites'),
  toggle: (productId: string) =>
    fetchApi<{ favorited: boolean; productIds: string[] }>(
      `/favorites/${productId}`,
      { method: 'POST' }
    ),
};
