"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActiveOffers = getActiveOffers;
exports.getOfferById = getOfferById;
const prisma_1 = require("../utils/prisma");
const errors_1 = require("../utils/errors");
async function getActiveOffers() {
    return prisma_1.prisma.offer.findMany({
        where: { isActive: true },
        orderBy: { createdAt: 'asc' },
    });
}
async function getOfferById(id) {
    const offer = await prisma_1.prisma.offer.findUnique({
        where: { id },
    });
    if (!offer) {
        throw new errors_1.NotFoundError('Offer not found');
    }
    return offer;
}
//# sourceMappingURL=offerService.js.map