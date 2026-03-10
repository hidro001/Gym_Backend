"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginationQuerySchema = exports.dateStringSchema = exports.timeStringSchema = exports.optionalObjectIdSchema = exports.objectIdSchema = void 0;
exports.idParamSchema = idParamSchema;
const zod_1 = require("zod");
/** MongoDB ObjectId string (24 hex chars) */
exports.objectIdSchema = zod_1.z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format');
/** Optional ObjectId */
exports.optionalObjectIdSchema = exports.objectIdSchema.optional();
/** Request params with single id (for use in params validation) */
function idParamSchema(resourceName) {
    return zod_1.z.object({
        id: exports.objectIdSchema.describe(`${resourceName} ID`),
    });
}
/** Time string HH:mm (24h) */
exports.timeStringSchema = zod_1.z
    .string()
    .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:mm)');
/** Date string YYYY-MM-DD or ISO datetime */
exports.dateStringSchema = zod_1.z.union([
    zod_1.z.string().datetime(),
    zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
]);
/** Pagination query params */
exports.paginationQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).optional().default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).optional().default(20),
});
//# sourceMappingURL=common.js.map