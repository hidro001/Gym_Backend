import { z } from 'zod';
export declare const updateProfileSchema: z.ZodObject<{
    body: z.ZodObject<{
        firstName: z.ZodOptional<z.ZodString>;
        lastName: z.ZodOptional<z.ZodString>;
        phone: z.ZodOptional<z.ZodString>;
        avatar: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        firstName?: string | undefined;
        lastName?: string | undefined;
        avatar?: string | undefined;
        phone?: string | undefined;
    }, {
        firstName?: string | undefined;
        lastName?: string | undefined;
        avatar?: string | undefined;
        phone?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        firstName?: string | undefined;
        lastName?: string | undefined;
        avatar?: string | undefined;
        phone?: string | undefined;
    };
}, {
    body: {
        firstName?: string | undefined;
        lastName?: string | undefined;
        avatar?: string | undefined;
        phone?: string | undefined;
    };
}>;
export declare const trainerProfileSchema: z.ZodObject<{
    body: z.ZodObject<{
        specialization: z.ZodString;
        bio: z.ZodDefault<z.ZodString>;
        certifications: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        availability: z.ZodDefault<z.ZodArray<z.ZodObject<{
            dayOfWeek: z.ZodNumber;
            startTime: z.ZodString;
            endTime: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            dayOfWeek: number;
            startTime: string;
            endTime: string;
        }, {
            dayOfWeek: number;
            startTime: string;
            endTime: string;
        }>, "many">>;
        hourlyRate: z.ZodOptional<z.ZodNumber>;
        isAvailable: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        specialization: string;
        bio: string;
        certifications: string[];
        availability: {
            dayOfWeek: number;
            startTime: string;
            endTime: string;
        }[];
        hourlyRate?: number | undefined;
        isAvailable?: boolean | undefined;
    }, {
        specialization: string;
        bio?: string | undefined;
        certifications?: string[] | undefined;
        availability?: {
            dayOfWeek: number;
            startTime: string;
            endTime: string;
        }[] | undefined;
        hourlyRate?: number | undefined;
        isAvailable?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        specialization: string;
        bio: string;
        certifications: string[];
        availability: {
            dayOfWeek: number;
            startTime: string;
            endTime: string;
        }[];
        hourlyRate?: number | undefined;
        isAvailable?: boolean | undefined;
    };
}, {
    body: {
        specialization: string;
        bio?: string | undefined;
        certifications?: string[] | undefined;
        availability?: {
            dayOfWeek: number;
            startTime: string;
            endTime: string;
        }[] | undefined;
        hourlyRate?: number | undefined;
        isAvailable?: boolean | undefined;
    };
}>;
//# sourceMappingURL=user.validator.d.ts.map