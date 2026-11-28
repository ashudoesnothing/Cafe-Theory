"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const errors_1 = require("../utils/errors");
const config_1 = require("../config");
function errorHandler(err, _req, res, _next) {
    if (err instanceof errors_1.AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
            ...(err.errors ? { errors: err.errors } : {}),
        });
        return;
    }
    if (config_1.config.nodeEnv === 'development') {
        console.error('Unhandled error:', err);
    }
    res.status(500).json({
        success: false,
        message: config_1.config.nodeEnv === 'development'
            ? err.message || 'Internal server error'
            : 'Something went wrong. Please try again later.',
    });
}
//# sourceMappingURL=errorHandler.js.map