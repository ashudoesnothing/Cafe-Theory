"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllProducts = getAllProducts;
exports.getFeaturedProducts = getFeaturedProducts;
exports.getProductById = getProductById;
exports.getAllCategories = getAllCategories;
const prisma_1 = require("../utils/prisma");
const errors_1 = require("../utils/errors");
async function getAllProducts(params) {
    const where = {};
    if (params.category) {
        where.category = { slug: params.category };
    }
    if (params.featured) {
        where.isFeatured = true;
        where.isAvailable = true;
    }
    const products = await prisma_1.prisma.product.findMany({
        where,
        include: {
            category: true,
        },
        orderBy: [{ isFeatured: 'desc' }, { name: 'asc' }],
    });
    if (params.search && params.search.trim().length > 0) {
        const q = params.search.trim().toLowerCase();
        return products.filter((p) => p.name.toLowerCase().includes(q) ||
            (p.description && p.description.toLowerCase().includes(q)) ||
            p.category.name.toLowerCase().includes(q));
    }
    return products;
}
async function getFeaturedProducts() {
    const [products, topSales] = await Promise.all([
        prisma_1.prisma.product.findMany({
            where: {
                isFeatured: true,
                isAvailable: true,
            },
            include: {
                category: true,
            },
            orderBy: { name: 'asc' },
        }),
        prisma_1.prisma.orderItem.groupBy({
            by: ['productId'],
            where: {
                productId: { not: null },
                order: { status: { not: 'cancelled' } },
            },
            _sum: { quantity: true },
            orderBy: { _sum: { quantity: 'desc' } },
            take: 2,
        }),
    ]);
    const bestSellerIds = new Set(topSales
        .filter((s) => s.productId && (s._sum.quantity ?? 0) > 0)
        .map((s) => s.productId));
    return products.map((p) => ({
        ...p,
        isBestSeller: bestSellerIds.has(p.id),
    }));
}
async function getProductById(id) {
    const product = await prisma_1.prisma.product.findUnique({
        where: { id },
        include: { category: true },
    });
    if (!product) {
        throw new errors_1.NotFoundError('Product not found');
    }
    return product;
}
async function getAllCategories() {
    return prisma_1.prisma.category.findMany({
        orderBy: { sortOrder: 'asc' },
        include: {
            _count: {
                select: { products: true },
            },
        },
    });
}
//# sourceMappingURL=productService.js.map