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
exports.register = register;
exports.login = login;
exports.logout = logout;
exports.me = me;
const config_1 = require("../config");
const authService = __importStar(require("../services/authService"));
const cookieOptions = {
    httpOnly: true,
    secure: config_1.config.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
};
async function register(req, res) {
    const { customer, token } = await authService.registerCustomer(req.body);
    res.cookie(config_1.config.cookieName, token, cookieOptions);
    res.status(201).json({ success: true, data: customer });
}
async function login(req, res) {
    const { customer, token } = await authService.loginCustomer(req.body);
    res.cookie(config_1.config.cookieName, token, cookieOptions);
    res.json({ success: true, data: customer });
}
async function logout(_req, res) {
    res.clearCookie(config_1.config.cookieName, {
        httpOnly: true,
        secure: config_1.config.nodeEnv === 'production',
        sameSite: 'lax',
        path: '/',
    });
    res.json({ success: true, message: 'Logged out successfully' });
}
async function me(req, res) {
    const customer = await authService.getCurrentCustomer(req.customer.id);
    res.json({ success: true, data: customer });
}
//# sourceMappingURL=authController.js.map