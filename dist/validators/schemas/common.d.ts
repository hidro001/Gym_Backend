import { z } from 'zod';
/** MongoDB ObjectId string (24 hex chars) */
export declare const objectIdSchema: z.ZodString;
/** Optional ObjectId */
export declare const optionalObjectIdSchema: z.ZodOptional<z.ZodString>;
/** Request params with single id (for use in params validation) */
export declare function idParamSchema(resourceName: string): z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
/** Time string HH:mm (24h) */
export declare const timeStringSchema: z.ZodString;
/** Date string YYYY-MM-DD or ISO datetime */
export declare const dateStringSchema: z.ZodUnion<[z.ZodString, z.ZodString]>;
/** Pagination query params */
export declare const paginationQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    limit: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    limit: number;
    page: number;
}, {
    limit?: number | undefined;
    page?: number | undefined;
}>;
//# sourceMappingURL=common.d.ts.map