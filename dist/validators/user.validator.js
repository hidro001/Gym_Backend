"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trainerProfileSchema = exports.updateProfileSchema = void 0;
const zod_1 = require("zod");
exports.updateProfileSchema = zod_1.z.object({
    body: zod_1.z.object({
        firstName: zod_1.z.string().min(1).max(50).optional(),
        lastName: zod_1.z.string().min(1).max(50).optional(),
        phone: zod_1.z.string().max(20).optional(),
        avatar: zod_1.z.string().url().optional(),
    }),
});
exports.trainerProfileSchema = zod_1.z.object({
    body: zod_1.z.object({
        specialization: zod_1.z.string().min(1, 'Specialization is required'),
        bio: zod_1.z.string().default(''),
        certifications: zod_1.z.array(zod_1.z.string()).default([]),
        availability: zod_1.z.array(zod_1.z.object({
            dayOfWeek: zod_1.z.number().min(0).max(6),
            startTime: zod_1.z.string(),
            endTime: zod_1.z.string(),
        })).default([]),
        hourlyRate: zod_1.z.number().min(0).optional(),
        isAvailable: zod_1.z.boolean().optional(),
    }),
});
//# sourceMappingURL=user.validator.js.map