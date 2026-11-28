"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateToken = generateToken;
exports.registerCustomer = registerCustomer;
exports.loginCustomer = loginCustomer;
exports.loginAdmin = loginAdmin;
exports.getCurrentCustomer = getCurrentCustomer;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_1 = require("../utils/prisma");
const config_1 = require("../config");
const errors_1 = require("../utils/errors");
const customerSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    phone: true,
    avatar: true,
    createdAt: true,
    updatedAt: true,
};
function generateToken(customer) {
    return jsonwebtoken_1.default.sign({ id: customer.id, email: customer.email, role: customer.role || 'customer' }, config_1.config.jwtSecret, { expiresIn: config_1.config.jwtExpiresIn });
}
async function registerCustomer(input) {
    const existing = await prisma_1.prisma.customer.findUnique({
        where: { email: input.email },
    });
    if (existing) {
        throw new errors_1.ValidationError('An account with this email already exists', {
            email: ['Email is already registered'],
        });
    }
    const passwordHash = await bcryptjs_1.default.hash(input.password, 12);
    const customer = await prisma_1.prisma.customer.create({
        data: {
            name: input.name,
            email: input.email,
            passwordHash,
            phone: input.phone || null,
        },
        select: customerSelect,
    });
    const token = generateToken(customer);
    return { customer, token };
}
async function loginCustomer(input) {
    const record = await prisma_1.prisma.customer.findUnique({
        where: { email: input.email },
    });
    if (!record) {
        throw new errors_1.UnauthorizedError('Invalid email or password');
    }
    const isMatch = await bcryptjs_1.default.compare(input.password, record.passwordHash);
    if (!isMatch) {
        throw new errors_1.UnauthorizedError('Invalid email or password');
    }
    const customer = {
        id: record.id,
        name: record.name,
        email: record.email,
        role: record.role,
        phone: record.phone,
        avatar: record.avatar,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
    };
    const token = generateToken(customer);
    return { customer, token };
}
async function loginAdmin(input) {
    const record = await prisma_1.prisma.customer.findUnique({
        where: { email: input.email },
    });
    if (!record) {
        throw new errors_1.UnauthorizedError('Invalid admin email or password');
    }
    const isMatch = await bcryptjs_1.default.compare(input.password, record.passwordHash);
    if (!isMatch) {
        throw new errors_1.UnauthorizedError('Invalid admin email or password');
    }
    if (record.role !== 'admin') {
        throw new errors_1.ForbiddenError('This account does not have administrator access');
    }
    const admin = {
        id: record.id,
        name: record.name,
        email: record.email,
        role: record.role,
        phone: record.phone,
        avatar: record.avatar,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
    };
    const token = generateToken(admin);
    return { admin, token };
}
async function getCurrentCustomer(customerId) {
    const customer = await prisma_1.prisma.customer.findUnique({
        where: { id: customerId },
        select: customerSelect,
    });
    if (!customer) {
        throw new errors_1.NotFoundError('Customer account not found');
    }
    return customer;
}
//# sourceMappingURL=authService.js.map