import { z } from 'zod';
export declare const createMembershipSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        description: z.ZodString;
        price: z.ZodNumber;
        durationDays: z.ZodNumber;
        features: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        description: string;
        price: number;
        durationDays: number;
        features: string[];
    }, {
        name: string;
        description: string;
        price: number;
        durationDays: number;
        features?: string[] | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        name: string;
        description: string;
        price: number;
        durationDays: number;
        features: string[];
    };
}, {
    body: {
        name: string;
        description: string;
        price: number;
        durationDays: number;
        features?: string[] | undefined;
    };
}>;
export declare const updateMembershipSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        price: z.ZodOptional<z.ZodNumber>;
        durationDays: z.ZodOptional<z.ZodNumber>;
        features: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        isActive?: boolean | undefined;
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        durationDays?: number | undefined;
        features?: string[] | undefined;
    }, {
        isActive?: boolean | undefined;
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        durationDays?: number | undefined;
        features?: string[] | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        isActive?: boolean | undefined;
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        durationDays?: number | undefined;
        features?: string[] | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        isActive?: boolean | undefined;
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        durationDays?: number | undefined;
        features?: string[] | undefined;
    };
}>;
export declare const purchaseMembershipSchema: z.ZodObject<{
    body: z.ZodObject<{
        membershipId: z.ZodString;
        paymentMethod: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        membershipId: string;
        paymentMethod: string;
    }, {
        membershipId: string;
        paymentMethod: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        membershipId: string;
        paymentMethod: string;
    };
}, {
    body: {
        membershipId: string;
        paymentMethod: string;
    };
}>;
//# sourceMappingURL=membership.validator.d.ts.map