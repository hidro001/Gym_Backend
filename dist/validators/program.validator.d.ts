import { z } from 'zod';
export declare const createProgramSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        description: z.ZodString;
        duration: z.ZodNumber;
        difficulty: z.ZodEnum<["beginner", "intermediate", "advanced"]>;
        category: z.ZodString;
        image: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        description: string;
        duration: number;
        difficulty: "beginner" | "intermediate" | "advanced";
        category: string;
        image?: string | undefined;
    }, {
        name: string;
        description: string;
        duration: number;
        difficulty: "beginner" | "intermediate" | "advanced";
        category: string;
        image?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        name: string;
        description: string;
        duration: number;
        difficulty: "beginner" | "intermediate" | "advanced";
        category: string;
        image?: string | undefined;
    };
}, {
    body: {
        name: string;
        description: string;
        duration: number;
        difficulty: "beginner" | "intermediate" | "advanced";
        category: string;
        image?: string | undefined;
    };
}>;
export declare const updateProgramSchema: z.ZodObject<{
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
        duration: z.ZodOptional<z.ZodNumber>;
        difficulty: z.ZodOptional<z.ZodEnum<["beginner", "intermediate", "advanced"]>>;
        category: z.ZodOptional<z.ZodString>;
        image: z.ZodOptional<z.ZodString>;
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        isActive?: boolean | undefined;
        name?: string | undefined;
        description?: string | undefined;
        image?: string | undefined;
        duration?: number | undefined;
        difficulty?: "beginner" | "intermediate" | "advanced" | undefined;
        category?: string | undefined;
    }, {
        isActive?: boolean | undefined;
        name?: string | undefined;
        description?: string | undefined;
        image?: string | undefined;
        duration?: number | undefined;
        difficulty?: "beginner" | "intermediate" | "advanced" | undefined;
        category?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        isActive?: boolean | undefined;
        name?: string | undefined;
        description?: string | undefined;
        image?: string | undefined;
        duration?: number | undefined;
        difficulty?: "beginner" | "intermediate" | "advanced" | undefined;
        category?: string | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        isActive?: boolean | undefined;
        name?: string | undefined;
        description?: string | undefined;
        image?: string | undefined;
        duration?: number | undefined;
        difficulty?: "beginner" | "intermediate" | "advanced" | undefined;
        category?: string | undefined;
    };
}>;
//# sourceMappingURL=program.validator.d.ts.map