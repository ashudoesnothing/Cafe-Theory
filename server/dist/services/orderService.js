"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createOrder = createOrder;
exports.getCustomerOrders = getCustomerOrders;
exports.getOrderById = getOrderById;
exports.reorderToCart = reorderToCart;
const prisma_1 = require("../utils/prisma");
const errors_1 = require("../utils/errors");
const TAX_RATE = 0.05;
function generateOrderNumber() {
    const timestampPart = Date.now().toString().slice(-5);
    const randomPart = Math.floor(100 + Math.random() * 900);
    return `CT-${timestampPart}${randomPart}`;
}
async function createOrder(customerId, input) {
    return prisma_1.prisma.$transaction(async (tx) => {
        const cartItems = await tx.cartItem.findMany({
            where: { customerId },
            include: { product: true },
        });
        if (cartItems.length === 0) {
            throw new errors_1.ValidationError('Your cart is empty. Add items before placing an order.');
        }
        const unavailableItems = cartItems.filter((item) => !item.product.isAvailable);
        if (unavailableItems.length > 0) {
            const names = unavailableItems.map((i) => i.product.name).join(', ');
            throw new errors_1.ValidationError(`Some items in your cart are currently unavailable: ${names}`);
        }
        // Server-side price calculation from database prices + cost snapshot
        const orderItemsData = cartItems.map((item) => {
            const unitPrice = item.product.price;
            const subtotal = Math.round(unitPrice * item.quantity * 100) / 100;
            const unitCost = item.product.costPrice ?? null;
            const costSubtotal = unitCost !== null ? Math.round(unitCost * item.quantity * 100) / 100 : null;
            return {
                productId: item.productId,
                productName: item.product.name,
                unitPrice,
                unitCost,
                quantity: item.quantity,
                subtotal,
                costSubtotal,
            };
        });
        const subtotal = Math.round(orderItemsData.reduce((sum, item) => sum + item.subtotal, 0) * 100) / 100;
        const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
        const total = Math.round((subtotal + tax) * 100) / 100;
        const order = await tx.order.create({
            data: {
                orderNumber: generateOrderNumber(),
                customerId,
                subtotal,
                tax,
                total,
                orderType: input.orderType,
                paymentMethod: input.paymentMethod,
                paymentStatus: 'pending',
                status: 'pending',
                customerName: input.customerName,
                customerEmail: input.customerEmail,
                customerPhone: input.customerPhone || null,
                items: {
                    create: orderItemsData,
                },
                statusHistory: {
                    create: {
                        status: 'pending',
                        note: `Order placed (${input.orderType}) — Payment pending (${input.paymentMethod.toUpperCase()})`,
                    },
                },
            },
            include: {
                items: true,
                statusHistory: {
                    orderBy: { createdAt: 'asc' },
                },
            },
        });
        await tx.cartItem.deleteMany({
            where: { customerId },
        });
        return order;
    }, { maxWait: 10000, timeout: 20000 });
}
async function getCustomerOrders(customerId) {
    return prisma_1.prisma.order.findMany({
        where: { customerId },
        include: {
            items: true,
            statusHistory: {
                orderBy: { createdAt: 'asc' },
            },
        },
        orderBy: { createdAt: 'desc' },
    });
}
async function getOrderById(customerId, orderId) {
    const order = await prisma_1.prisma.order.findUnique({
        where: { id: orderId },
        include: {
            items: true,
            statusHistory: {
                orderBy: { createdAt: 'asc' },
            },
        },
    });
    if (!order) {
        throw new errors_1.NotFoundError('Order not found');
    }
    if (order.customerId !== customerId) {
        throw new errors_1.ForbiddenError('You do not have access to this order');
    }
    return order;
}
async function reorderToCart(customerId, orderId) {
    const order = await prisma_1.prisma.order.findUnique({
        where: { id: orderId },
        include: {
            items: {
                include: {
                    product: true,
                },
            },
        },
    });
    if (!order) {
        throw new errors_1.NotFoundError('Order not found');
    }
    if (order.customerId !== customerId) {
        throw new errors_1.ForbiddenError('You do not have access to this order');
    }
    let added = 0;
    const unavailable = [];
    for (const item of order.items) {
        if (!item.product || !item.product.isAvailable) {
            unavailable.push(item.productName);
            continue;
        }
        const existing = await prisma_1.prisma.cartItem.findUnique({
            where: {
                customerId_productId: {
                    customerId,
                    productId: item.product.id,
                },
            },
        });
        if (existing) {
            await prisma_1.prisma.cartItem.update({
                where: { id: existing.id },
                data: { quantity: Math.min(existing.quantity + item.quantity, 50) },
            });
        }
        else {
            await prisma_1.prisma.cartItem.create({
                data: {
                    customerId,
                    productId: item.product.id,
                    quantity: item.quantity,
                },
            });
        }
        added += 1;
    }
    return { added, unavailable };
}
//# sourceMappingURL=orderService.js.map