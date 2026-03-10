import { z } from 'zod';
export declare const contactSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodString;
        subject: z.ZodString;
        message: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        email: string;
        name: string;
        message: string;
        subject: string;
    }, {
        email: string;
        name: string;
        message: string;
        subject: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
        name: string;
        message: string;
        subject: string;
    };
}, {
    body: {
        email: string;
        name: string;
        message: string;
        subject: string;
    };
}>;
//# sourceMappingURL=contact.validator.d.ts.map