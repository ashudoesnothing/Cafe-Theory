"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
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
        req.customer = { id: decoded.id, email: decoded.email };
        next();
    }
    catch {
        throw new errors_1.UnauthorizedError('Session expired or invalid. Please sign in again');
    }
}
//# sourceMappingURL=auth.js.map