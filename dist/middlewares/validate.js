"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
exports.validateMultiple = validateMultiple;
const zod_1 = require("zod");
const ApiError_1 = require("../utils/ApiError");
function validate(schema, target) {
    return (req, _res, next) => {
        try {
            if (target) {
                const data = req[target];
                const result = schema.parse({ [target]: data });
                req[target] = result[target];
            }
            else {
                const combined = { body: req.body, params: req.params ?? {}, query: req.query ?? {} };
                const result = schema.parse(combined);
                if (result.body !== undefined)
                    req.body = result.body;
                if (result.params !== undefined)
                    req.params = result.params;
                if (result.query !== undefined)
                    req.query = result.query;
            }
            next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const message = error.errors.map((e) => e.message).join(', ');
                next(ApiError_1.ApiError.badRequest(message));
            }
            else {
                next(error);
            }
        }
    };
}
function validateMultiple(schemas) {
    return (req, _res, next) => {
        try {
            for (const { schema, target } of schemas) {
                const data = req[target];
                const result = schema.parse({ [target]: data });
                req[target] = result[target];
            }
            next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const message = error.errors.map((e) => e.message).join(', ');
                next(ApiError_1.ApiError.badRequest(message));
            }
            else {
                next(error);
            }
        }
    };
}
//# sourceMappingURL=validate.js.map