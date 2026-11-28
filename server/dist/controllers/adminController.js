"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminLogin = adminLogin;
exports.adminLogout = adminLogout;
exports.adminMe = adminMe;
exports.getDashboard = getDashboard;
exports.getOrders = getOrders;
exports.getOrderById = getOrderById;
exports.updateOrderStatus = updateOrderStatus;
exports.getProducts = getProducts;
exports.updateProduct = updateProduct;
exports.createProduct = createProduct;
exports.getAnalytics = getAnalytics;
exports.getIngredients = getIngredients;
exports.createIngredient = createIngredient;
exports.updateIngredient = updateIngredient;
exports.deleteIngredient = deleteIngredient;
const config_1 = require("../config");
const authService = __importStar(require("../services/authService"));
const adminService = __importStar(require("../services/adminDashboardService"));
const adminCookieOptions = {
    httpOnly: true,
    secure: config_1.config.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
};
async function adminLogin(req, res) {
    const { admin, token } = await authService.loginAdmin(req.body);
    res.cookie(config_1.config.adminCookieName, token, adminCookieOptions);
    res.json({ success: true, data: admin });
}
async function adminLogout(_req, res) {
    res.clearCookie(config_1.config.adminCookieName, {
        httpOnly: true,
        secure: config_1.config.nodeEnv === 'production',
        sameSite: 'lax',
        path: '/',
    });
    res.json({ success: true, message: 'Admin logged out' });
}
async function adminMe(req, res) {
    const admin = await authService.getCurrentCustomer(req.customer.id);
    res.json({ success: true, data: admin });
}
const VALID_RANGES = [
    'today',
    'yesterday',
    '7d',
    '30d',
    'this_month',
    'last_month',
    'custom',
];
const VALID_GRANULARITIES = ['daily', 'weekly', 'monthly'];
async function getDashboard(req, res) {
    const rawRange = String(req.query.range || '30d');
    const rawGranularity = String(req.query.granularity || 'daily');
    const range = VALID_RANGES.includes(rawRange) ? rawRange : '30d';
    const granularity = VALID_GRANULARITIES.includes(rawGranularity)
        ? rawGranularity
        : 'daily';
    const startDate = typeof req.query.startDate === 'string' ? req.query.startDate : undefined;
    const endDate = typeof req.query.endDate === 'string' ? req.query.endDate : undefined;
    const data = await adminService.getAdminDashboardData({
        range,
        granularity,
        startDate,
        endDate,
    });
    res.json({ success: true, data });
}
async function getOrders(_req, res) {
    const orders = await adminService.getAdminOrders();
    res.json({ success: true, data: orders });
}
async function getOrderById(req, res) {
    const order = await adminService.getAdminOrderById(String(req.params.id));
    res.json({ success: true, data: order });
}
async function updateOrderStatus(req, res) {
    const order = await adminService.updateAdminOrderStatus(String(req.params.id), req.body);
    res.json({ success: true, data: order });
}
async function getProducts(_req, res) {
    const data = await adminService.getAdminProducts();
    res.json({ success: true, data });
}
async function updateProduct(req, res) {
    const product = await adminService.updateAdminProduct(String(req.params.id), req.body);
    res.json({ success: true, data: product });
}
async function createProduct(req, res) {
    const product = await adminService.createAdminProduct(req.body);
    res.status(201).json({ success: true, data: product });
}
async function getAnalytics(_req, res) {
    const data = await adminService.getAdminAnalytics();
    res.json({ success: true, data });
}
async function getIngredients(_req, res) {
    const items = await adminService.getAdminIngredients();
    res.json({ success: true, data: items });
}
async function createIngredient(req, res) {
    const item = await adminService.createAdminIngredient(req.body);
    res.status(201).json({ success: true, data: item });
}
async function updateIngredient(req, res) {
    const item = await adminService.updateAdminIngredient(String(req.params.id), req.body);
    res.json({ success: true, data: item });
}
async function deleteIngredient(req, res) {
    await adminService.deleteAdminIngredient(String(req.params.id));
    res.json({ success: true, message: 'Ingredient removed' });
}
//# sourceMappingURL=adminController.js.map