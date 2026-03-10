import { z } from 'zod';
import { objectIdSchema } from './schemas/common';

export const createProgramSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required').max(100),
    description: z.string().min(1, 'Description is required'),
    duration: z.number().int().min(1, 'Duration must be at least 1'),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    category: z.string().min(1, 'Category is required'),
    image: z.string().url().optional(),
  }),
});

export const updateProgramSchema = z.object({
  params: z.object({ id: objectIdSchema }),
  body: z.object({
    name: z.string().min(1).max(100).optional(),
    description: z.string().optional(),
    duration: z.number().int().min(1).optional(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    category: z.string().optional(),
    image: z.string().url().optional(),
    isActive: z.boolean().optional(),
  }),
});
