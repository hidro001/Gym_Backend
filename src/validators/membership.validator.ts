import { z } from 'zod';
import { objectIdSchema } from './schemas/common';

export const createMembershipSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required').max(100),
    description: z.string().min(1, 'Description is required'),
    price: z.number().min(0, 'Price must be positive'),
    durationDays: z.number().int().min(1, 'Duration must be at least 1 day'),
    features: z.array(z.string()).default([]),
  }),
});

export const updateMembershipSchema = z.object({
  params: z.object({ id: objectIdSchema }),
  body: z.object({
    name: z.string().min(1).max(100).optional(),
    description: z.string().optional(),
    price: z.number().min(0).optional(),
    durationDays: z.number().int().min(1).optional(),
    features: z.array(z.string()).optional(),
    isActive: z.boolean().optional(),
  }),
});

export const purchaseMembershipSchema = z.object({
  body: z.object({
    membershipId: objectIdSchema,
    paymentMethod: z.string().min(1, 'Payment method is required'),
  }),
});
