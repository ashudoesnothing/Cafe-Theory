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
app.use((0, cors_1.default)({
    origin: config_1.config.clientUrl,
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
// Health check
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'cup-theory-api', timestamp: new Date().toISOString() });
});
// Centralized error handler
app.use(errorHandler_1.errorHandler);
app.listen(config_1.config.port, () => {
    console.log(`☕ Cup Theory API running on http://localhost:${config_1.config.port}`);
});
exports.default = app;
//# sourceMappingURL=index.js.map