"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.purchaseMembershipSchema = exports.updateMembershipSchema = exports.createMembershipSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./schemas/common");
exports.createMembershipSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, 'Name is required').max(100),
        description: zod_1.z.string().min(1, 'Description is required'),
        price: zod_1.z.number().min(0, 'Price must be positive'),
        durationDays: zod_1.z.number().int().min(1, 'Duration must be at least 1 day'),
        features: zod_1.z.array(zod_1.z.string()).default([]),
    }),
});
exports.updateMembershipSchema = zod_1.z.object({
    params: zod_1.z.object({ id: common_1.objectIdSchema }),
    body: zod_1.z.object({
        name: zod_1.z.string().min(1).max(100).optional(),
        description: zod_1.z.string().optional(),
        price: zod_1.z.number().min(0).optional(),
        durationDays: zod_1.z.number().int().min(1).optional(),
        features: zod_1.z.array(zod_1.z.string()).optional(),
        isActive: zod_1.z.boolean().optional(),
    }),
});
exports.purchaseMembershipSchema = zod_1.z.object({
    body: zod_1.z.object({
        membershipId: common_1.objectIdSchema,
        paymentMethod: zod_1.z.string().min(1, 'Payment method is required'),
    }),
});
//# sourceMappingURL=membership.validator.js.map