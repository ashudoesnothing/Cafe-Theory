"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
const errors_1 = require("../utils/errors");
function validate(schema) {
    return (req, _res, next) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            const flattened = result.error.flatten().fieldErrors;
            const errors = {};
            for (const [key, messages] of Object.entries(flattened)) {
                if (Array.isArray(messages) && messages.length > 0) {
                    errors[key] = messages;
                }
            }
            const firstError = Object.values(errors)[0]?.[0] || 'Invalid request data';
            throw new errors_1.ValidationError(firstError, errors);
        }
        req.body = result.data;
        next();
    };
}
//# sourceMappingURL=validate.js.map