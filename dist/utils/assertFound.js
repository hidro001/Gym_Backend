"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertFound = assertFound;
const ApiError_1 = require("./ApiError");
/**
 * Asserts that a value is non-null. Throws ApiError.notFound otherwise.
 * Use in services after findById/findOne to avoid repeated if (!x) throw ...
 */
function assertFound(value, message = 'Resource not found') {
    if (value == null) {
        throw ApiError_1.ApiError.notFound(message);
    }
}
//# sourceMappingURL=assertFound.js.map