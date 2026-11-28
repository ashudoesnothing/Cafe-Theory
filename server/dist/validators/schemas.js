"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePasswordSchema = exports.updateProfileSchema = exports.createOrderSchema = exports.updateCartItemSchema = exports.addToCartSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
    email: zod_1.z.string().trim().email('Please enter a valid email address').toLowerCase(),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters').max(100),
    phone: zod_1.z.string().trim().max(20).optional().or(zod_1.z.literal('')),
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().trim().email('Please enter a valid email address').toLowerCase(),
    password: zod_1.z.string().min(1, 'Password is required'),
});
exports.addToCartSchema = zod_1.z.object({
    productId: zod_1.z.string().min(1, 'Product ID is required'),
    quantity: zod_1.z.number().int().min(1, 'Quantity must be at least 1').max(50).default(1),
});
exports.updateCartItemSchema = zod_1.z.object({
    quantity: zod_1.z.number().int().min(1, 'Quantity must be at least 1').max(50),
});
exports.createOrderSchema = zod_1.z.object({
    orderType: zod_1.z.enum(['dine-in', 'takeaway'], {
        errorMap: () => ({ message: 'Order type must be dine-in or takeaway' }),
    }),
    paymentMethod: zod_1.z.enum(['cash', 'card', 'upi'], {
        errorMap: () => ({ message: 'Payment method must be cash, card, or upi' }),
    }),
    customerName: zod_1.z.string().trim().min(2, 'Customer name must be at least 2 characters').max(80),
    customerEmail: zod_1.z.string().trim().email('Valid email is required'),
    customerPhone: zod_1.z.string().trim().max(20).optional().or(zod_1.z.literal('')),
});
exports.updateProfileSchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(2, 'Name must be at least 2 characters').max(80).optional(),
    phone: zod_1.z.string().trim().max(20).optional().or(zod_1.z.literal('')),
});
exports.changePasswordSchema = zod_1.z.object({
    currentPassword: zod_1.z.string().min(1, 'Current password is required'),
    newPassword: zod_1.z.string().min(6, 'New password must be at least 6 characters').max(100),
});
//# sourceMappingURL=schemas.js.map