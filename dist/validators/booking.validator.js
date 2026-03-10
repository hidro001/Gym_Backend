"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBookingsQuerySchema = exports.updateBookingSchema = exports.createBookingSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./schemas/common");
exports.createBookingSchema = zod_1.z.object({
    body: zod_1.z.object({
        trainerId: common_1.objectIdSchema,
        programId: common_1.optionalObjectIdSchema,
        date: common_1.dateStringSchema,
        startTime: common_1.timeStringSchema,
        endTime: common_1.timeStringSchema,
        notes: zod_1.z.string().max(500).optional(),
    }),
});
exports.updateBookingSchema = zod_1.z.object({
    params: zod_1.z.object({ id: common_1.objectIdSchema }),
    body: zod_1.z.object({
        status: zod_1.z.enum(['pending', 'confirmed', 'cancelled', 'completed']).optional(),
        date: zod_1.z.string().optional(),
        startTime: common_1.timeStringSchema.optional(),
        endTime: common_1.timeStringSchema.optional(),
        notes: zod_1.z.string().max(500).optional(),
    }),
});
exports.getBookingsQuerySchema = zod_1.z.object({
    query: common_1.paginationQuerySchema.extend({
        memberId: common_1.optionalObjectIdSchema,
        trainerId: common_1.optionalObjectIdSchema,
        status: zod_1.z.enum(['pending', 'confirmed', 'cancelled', 'completed']).optional(),
        from: zod_1.z.string().optional(),
        to: zod_1.z.string().optional(),
    }),
});
//# sourceMappingURL=booking.validator.js.map