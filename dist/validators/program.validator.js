"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProgramSchema = exports.createProgramSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./schemas/common");
exports.createProgramSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, 'Name is required').max(100),
        description: zod_1.z.string().min(1, 'Description is required'),
        duration: zod_1.z.number().int().min(1, 'Duration must be at least 1'),
        difficulty: zod_1.z.enum(['beginner', 'intermediate', 'advanced']),
        category: zod_1.z.string().min(1, 'Category is required'),
        image: zod_1.z.string().url().optional(),
    }),
});
exports.updateProgramSchema = zod_1.z.object({
    params: zod_1.z.object({ id: common_1.objectIdSchema }),
    body: zod_1.z.object({
        name: zod_1.z.string().min(1).max(100).optional(),
        description: zod_1.z.string().optional(),
        duration: zod_1.z.number().int().min(1).optional(),
        difficulty: zod_1.z.enum(['beginner', 'intermediate', 'advanced']).optional(),
        category: zod_1.z.string().optional(),
        image: zod_1.z.string().url().optional(),
        isActive: zod_1.z.boolean().optional(),
    }),
});
//# sourceMappingURL=program.validator.js.map