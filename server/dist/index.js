"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const config_1 = require("./config");
const errorHandler_1 = require("./middleware/errorHandler");
const auth_1 = __importDefault(require("./routes/auth"));
const products_1 = __importDefault(require("./routes/products"));
const categories_1 = __importDefault(require("./routes/categories"));
const offers_1 = __importDefault(require("./routes/offers"));
const cart_1 = __importDefault(require("./routes/cart"));
const orders_1 = __importDefault(require("./routes/orders"));
const profile_1 = __importDefault(require("./routes/profile"));
const admin_1 = __importDefault(require("./routes/admin"));
const favorites_1 = __importDefault(require("./routes/favorites"));
const app = (0, express_1.default)();
// Trust Render / reverse proxy headers for secure cookies in production
app.set('trust proxy', 1);
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        if (!origin) {
            callback(null, true);
            return;
        }
        const normalizedOrigin = origin.replace(/\/+$/, '');
        if (config_1.config.allowedOrigins.includes(normalizedOrigin)) {
            callback(null, true);
            return;
        }
        callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
}));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
// API Routes
app.use('/api/auth', auth_1.default);
app.use('/api/products', products_1.default);
app.use('/api/categories', categories_1.default);
app.use('/api/offers', offers_1.default);
app.use('/api/cart', cart_1.default);
app.use('/api/orders', orders_1.default);
app.use('/api/profile', profile_1.default);
app.use('/api/favorites', favorites_1.default);
app.use('/api/admin', admin_1.default);
function healthHandler(_req, res) {
    res.json({ status: 'ok', service: 'cup-theory-api', timestamp: new Date().toISOString() });
}
// Health check endpoints (root /health for Render + /api/health for Vite proxy/API clients)
app.get('/health', healthHandler);
app.get('/api/health', healthHandler);
// Centralized error handler
app.use(errorHandler_1.errorHandler);
app.listen(config_1.config.port, '0.0.0.0', () => {
    console.log(`☕ Cup Theory API running on http://0.0.0.0:${config_1.config.port}`);
});
exports.default = app;
//# sourceMappingURL=index.js.map