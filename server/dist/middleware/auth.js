"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
exports.authenticateAdmin = authenticateAdmin;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const errors_1 = require("../utils/errors");
function authenticate(req, _res, next) {
    const token = req.cookies?.[config_1.config.cookieName];
    if (!token) {
        throw new errors_1.UnauthorizedError('Please sign in to continue');
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, config_1.config.jwtSecret);
        req.customer = { id: decoded.id, email: decoded.email, role: decoded.role };
        next();
    }
    catch {
        throw new errors_1.UnauthorizedError('Session expired or invalid. Please sign in again');
    }
}
function authenticateAdmin(req, _res, next) {
    const token = req.cookies?.[config_1.config.adminCookieName];
    if (!token) {
        throw new errors_1.UnauthorizedError('Admin authentication required');
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, config_1.config.jwtSecret);
        if (decoded.role !== 'admin') {
            throw new errors_1.ForbiddenError('Admin privileges required');
        }
        req.customer = { id: decoded.id, email: decoded.email, role: decoded.role };
        next();
    }
    catch (err) {
        if (err instanceof errors_1.ForbiddenError)
            throw err;
        throw new errors_1.UnauthorizedError('Admin session expired or invalid');
    }
}
//# sourceMappingURL=auth.js.map