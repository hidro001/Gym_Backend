import { z } from 'zod';
import { objectIdSchema, optionalObjectIdSchema, timeStringSchema, dateStringSchema, paginationQuerySchema } from './schemas/common';

export const createBookingSchema = z.object({
  body: z.object({
    trainerId: objectIdSchema,
    programId: optionalObjectIdSchema,
    date: dateStringSchema,
    startTime: timeStringSchema,
    endTime: timeStringSchema,
    notes: z.string().max(500).optional(),
  }),
});

export const updateBookingSchema = z.object({
  params: z.object({ id: objectIdSchema }),
  body: z.object({
    status: z.enum(['pending', 'confirmed', 'cancelled', 'completed']).optional(),
    date: z.string().optional(),
    startTime: timeStringSchema.optional(),
    endTime: timeStringSchema.optional(),
    notes: z.string().max(500).optional(),
  }),
});

export const getBookingsQuerySchema = z.object({
  query: paginationQuerySchema.extend({
    memberId: optionalObjectIdSchema,
    trainerId: optionalObjectIdSchema,
    status: z.enum(['pending', 'confirmed', 'cancelled', 'completed']).optional(),
    from: z.string().optional(),
    to: z.string().optional(),
  }),
});
