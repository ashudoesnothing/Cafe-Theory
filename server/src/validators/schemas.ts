import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
  phone: z.string().trim().max(20).optional().or(z.literal('')),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

export const addToCartSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  quantity: z.number().int().min(1, 'Quantity must be at least 1').max(50).default(1),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1, 'Quantity must be at least 1').max(50),
});

export const createOrderSchema = z.object({
  orderType: z.enum(['dine-in', 'takeaway'], {
    errorMap: () => ({ message: 'Order type must be dine-in or takeaway' }),
  }),
  paymentMethod: z.enum(['cash', 'card', 'upi'], {
    errorMap: () => ({ message: 'Payment method must be cash, card, or upi' }),
  }),
  customerName: z.string().trim().min(2, 'Customer name must be at least 2 characters').max(80),
  customerEmail: z.string().trim().email('Valid email is required'),
  customerPhone: z.string().trim().max(20).optional().or(z.literal('')),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80).optional(),
  phone: z.string().trim().max(20).optional().or(z.literal('')),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters').max(100),
});
