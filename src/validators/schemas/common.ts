import { z } from 'zod';

/** MongoDB ObjectId string (24 hex chars) */
export const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format');

/** Optional ObjectId */
export const optionalObjectIdSchema = objectIdSchema.optional();

/** Request params with single id (for use in params validation) */
export function idParamSchema(resourceName: string) {
  return z.object({
    id: objectIdSchema.describe(`${resourceName} ID`),
  });
}

/** Time string HH:mm (24h) */
export const timeStringSchema = z
  .string()
  .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:mm)');

/** Date string YYYY-MM-DD or ISO datetime */
export const dateStringSchema = z.union([
  z.string().datetime(),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
]);

/** Pagination query params */
export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
});
