import { z } from 'zod';

export const updateProfileSchema = z.object({
  body: z.object({
    firstName: z.string().min(1).max(50).optional(),
    lastName: z.string().min(1).max(50).optional(),
    phone: z.string().max(20).optional(),
    avatar: z.string().url().optional(),
  }),
});

export const trainerProfileSchema = z.object({
  body: z.object({
    specialization: z.string().min(1, 'Specialization is required'),
    bio: z.string().default(''),
    certifications: z.array(z.string()).default([]),
    availability: z.array(
      z.object({
        dayOfWeek: z.number().min(0).max(6),
        startTime: z.string(),
        endTime: z.string(),
      })
    ).default([]),
    hourlyRate: z.number().min(0).optional(),
    isAvailable: z.boolean().optional(),
  }),
});
