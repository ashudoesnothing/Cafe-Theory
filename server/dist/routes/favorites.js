"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const prisma_1 = require("../utils/prisma");
const errors_1 = require("../utils/errors");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
router.get('/', async (req, res) => {
    const rows = await prisma_1.prisma.favorite.findMany({
        where: { customerId: req.customer.id },
        select: { productId: true },
    });
    res.json({ success: true, data: rows.map((r) => r.productId) });
});
router.post('/:productId', async (req, res) => {
    const productId = String(req.params.productId);
    const customerId = req.customer.id;
    const product = await prisma_1.prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
        throw new errors_1.NotFoundError('Product not found');
    }
    const existing = await prisma_1.prisma.favorite.findUnique({
        where: { customerId_productId: { customerId, productId } },
    });
    let favorited = false;
    if (existing) {
        await prisma_1.prisma.favorite.delete({ where: { id: existing.id } });
    }
    else {
        await prisma_1.prisma.favorite.create({ data: { customerId, productId } });
        favorited = true;
    }
    const rows = await prisma_1.prisma.favorite.findMany({
        where: { customerId },
        select: { productId: true },
    });
    res.json({
        success: true,
        data: { favorited, productIds: rows.map((r) => r.productId) },
    });
});
exports.default = router;
//# sourceMappingURL=favorites.js.map