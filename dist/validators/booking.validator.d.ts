import { z } from 'zod';
export declare const createBookingSchema: z.ZodObject<{
    body: z.ZodObject<{
        trainerId: z.ZodString;
        programId: z.ZodOptional<z.ZodString>;
        date: z.ZodUnion<[z.ZodString, z.ZodString]>;
        startTime: z.ZodString;
        endTime: z.ZodString;
        notes: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        date: string;
        startTime: string;
        endTime: string;
        trainerId: string;
        programId?: string | undefined;
        notes?: string | undefined;
    }, {
        date: string;
        startTime: string;
        endTime: string;
        trainerId: string;
        programId?: string | undefined;
        notes?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        date: string;
        startTime: string;
        endTime: string;
        trainerId: string;
        programId?: string | undefined;
        notes?: string | undefined;
    };
}, {
    body: {
        date: string;
        startTime: string;
        endTime: string;
        trainerId: string;
        programId?: string | undefined;
        notes?: string | undefined;
    };
}>;
export declare const updateBookingSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        status: z.ZodOptional<z.ZodEnum<["pending", "confirmed", "cancelled", "completed"]>>;
        date: z.ZodOptional<z.ZodString>;
        startTime: z.ZodOptional<z.ZodString>;
        endTime: z.ZodOptional<z.ZodString>;
        notes: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        date?: string | undefined;
        startTime?: string | undefined;
        endTime?: string | undefined;
        status?: "pending" | "confirmed" | "cancelled" | "completed" | undefined;
        notes?: string | undefined;
    }, {
        date?: string | undefined;
        startTime?: string | undefined;
        endTime?: string | undefined;
        status?: "pending" | "confirmed" | "cancelled" | "completed" | undefined;
        notes?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        date?: string | undefined;
        startTime?: string | undefined;
        endTime?: string | undefined;
        status?: "pending" | "confirmed" | "cancelled" | "completed" | undefined;
        notes?: string | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        date?: string | undefined;
        startTime?: string | undefined;
        endTime?: string | undefined;
        status?: "pending" | "confirmed" | "cancelled" | "completed" | undefined;
        notes?: string | undefined;
    };
}>;
export declare const getBookingsQuerySchema: z.ZodObject<{
    query: z.ZodObject<{
        page: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
        limit: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    } & {
        memberId: z.ZodOptional<z.ZodString>;
        trainerId: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<["pending", "confirmed", "cancelled", "completed"]>>;
        from: z.ZodOptional<z.ZodString>;
        to: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        limit: number;
        page: number;
        memberId?: string | undefined;
        trainerId?: string | undefined;
        status?: "pending" | "confirmed" | "cancelled" | "completed" | undefined;
        from?: string | undefined;
        to?: string | undefined;
    }, {
        limit?: number | undefined;
        memberId?: string | undefined;
        trainerId?: string | undefined;
        status?: "pending" | "confirmed" | "cancelled" | "completed" | undefined;
        page?: number | undefined;
        from?: string | undefined;
        to?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    query: {
        limit: number;
        page: number;
        memberId?: string | undefined;
        trainerId?: string | undefined;
        status?: "pending" | "confirmed" | "cancelled" | "completed" | undefined;
        from?: string | undefined;
        to?: string | undefined;
    };
}, {
    query: {
        limit?: number | undefined;
        memberId?: string | undefined;
        trainerId?: string | undefined;
        status?: "pending" | "confirmed" | "cancelled" | "completed" | undefined;
        page?: number | undefined;
        from?: string | undefined;
        to?: string | undefined;
    };
}>;
//# sourceMappingURL=booking.validator.d.ts.map