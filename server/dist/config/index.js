"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authCookieOptions = exports.authCookieBaseOptions = exports.config = void 0;
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../../../.env') });
const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';
const jwtSecret = process.env.JWT_SECRET || (isProduction ? '' : 'cup-theory-dev-secret-key-2024');
if (!jwtSecret) {
    throw new Error('JWT_SECRET environment variable is required in production');
}
const rawClientUrls = process.env.CLIENT_URL || 'http://localhost:5173';
const allowedOrigins = rawClientUrls
    .split(',')
    .map((url) => url.trim().replace(/\/+$/, ''))
    .filter(Boolean);
exports.config = {
    nodeEnv,
    isProduction,
    port: Number(process.env.PORT) || 3001,
    jwtSecret,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
    clientUrl: allowedOrigins[0] || 'http://localhost:5173',
    allowedOrigins,
    cookieName: 'cup-theory-token',
    adminCookieName: 'cup-theory-admin-token',
};
exports.authCookieBaseOptions = {
    httpOnly: true,
    secure: exports.config.isProduction,
    sameSite: (exports.config.isProduction ? 'none' : 'lax'),
    path: '/',
};
exports.authCookieOptions = {
    ...exports.authCookieBaseOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
};
//# sourceMappingURL=index.js.map