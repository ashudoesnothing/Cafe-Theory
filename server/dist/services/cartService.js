"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCart = getCart;
exports.addCartItem = addCartItem;
exports.updateCartItem = updateCartItem;
exports.removeCartItem = removeCartItem;
exports.clearCart = clearCart;
const prisma_1 = require("../utils/prisma");
const errors_1 = require("../utils/errors");
const TAX_RATE = 0.05;
async function getCart(customerId) {
    const items = await prisma_1.prisma.cartItem.findMany({
        where: { customerId },
        include: {
            product: {
                include: {
                    category: true,
                },
            },
        },
        orderBy: { createdAt: 'asc' },
    });
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const roundedSubtotal = Math.round(subtotal * 100) / 100;
    const tax = Math.round(roundedSubtotal * TAX_RATE * 100) / 100;
    const total = Math.round((roundedSubtotal + tax) * 100) / 100;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    return {
        items,
        subtotal: roundedSubtotal,
        tax,
        total,
        itemCount,
    };
}
async function addCartItem(customerId, productId, quantity) {
    const product = await prisma_1.prisma.product.findUnique({
        where: { id: productId },
    });
    if (!product) {
        throw new errors_1.NotFoundError('Product not found');
    }
    if (!product.isAvailable) {
        throw new errors_1.ValidationError(`${product.name} is currently unavailable`);
    }
    const existing = await prisma_1.prisma.cartItem.findUnique({
        where: {
            customerId_productId: {
                customerId,
                productId,
            },
        },
    });
    if (existing) {
        await prisma_1.prisma.cartItem.update({
            where: { id: existing.id },
            data: { quantity: Math.min(existing.quantity + quantity, 50) },
        });
    }
    else {
        await prisma_1.prisma.cartItem.create({
            data: {
                customerId,
                productId,
                quantity,
            },
        });
    }
    return getCart(customerId);
}
async function updateCartItem(customerId, itemId, quantity) {
    const item = await prisma_1.prisma.cartItem.findUnique({
        where: { id: itemId },
        include: { product: true },
    });
    if (!item) {
        throw new errors_1.NotFoundError('Cart item not found');
    }
    if (item.customerId !== customerId) {
        throw new errors_1.ForbiddenError('You cannot modify this cart item');
    }
    if (!item.product.isAvailable) {
        throw new errors_1.ValidationError(`${item.product.name} is currently unavailable`);
    }
    await prisma_1.prisma.cartItem.update({
        where: { id: itemId },
        data: { quantity },
    });
    return getCart(customerId);
}
async function removeCartItem(customerId, itemId) {
    const item = await prisma_1.prisma.cartItem.findUnique({
        where: { id: itemId },
    });
    if (!item) {
        throw new errors_1.NotFoundError('Cart item not found');
    }
    if (item.customerId !== customerId) {
        throw new errors_1.ForbiddenError('You cannot remove this cart item');
    }
    await prisma_1.prisma.cartItem.delete({
        where: { id: itemId },
    });
    return getCart(customerId);
}
async function clearCart(customerId) {
    await prisma_1.prisma.cartItem.deleteMany({
        where: { customerId },
    });
}
//# sourceMappingURL=cartService.js.map