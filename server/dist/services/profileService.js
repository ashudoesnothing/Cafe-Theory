"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = getProfile;
exports.updateProfile = updateProfile;
exports.changePassword = changePassword;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = require("../utils/prisma");
const errors_1 = require("../utils/errors");
const customerSelect = {
    id: true,
    name: true,
    email: true,
    phone: true,
    avatar: true,
    createdAt: true,
    updatedAt: true,
};
async function getProfile(customerId) {
    const customer = await prisma_1.prisma.customer.findUnique({
        where: { id: customerId },
        select: customerSelect,
    });
    if (!customer) {
        throw new errors_1.NotFoundError('Customer not found');
    }
    return customer;
}
async function updateProfile(customerId, input) {
    const data = {};
    if (input.name !== undefined) {
        data.name = input.name;
    }
    if (input.phone !== undefined) {
        data.phone = input.phone === '' ? null : input.phone;
    }
    return prisma_1.prisma.customer.update({
        where: { id: customerId },
        data,
        select: customerSelect,
    });
}
async function changePassword(customerId, input) {
    const customer = await prisma_1.prisma.customer.findUnique({
        where: { id: customerId },
    });
    if (!customer) {
        throw new errors_1.NotFoundError('Customer not found');
    }
    const isMatch = await bcryptjs_1.default.compare(input.currentPassword, customer.passwordHash);
    if (!isMatch) {
        throw new errors_1.ValidationError('Current password is incorrect', {
            currentPassword: ['Current password is incorrect'],
        });
    }
    const newHash = await bcryptjs_1.default.hash(input.newPassword, 12);
    await prisma_1.prisma.customer.update({
        where: { id: customerId },
        data: { passwordHash: newHash },
    });
}
//# sourceMappingURL=profileService.js.map