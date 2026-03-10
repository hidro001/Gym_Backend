/**
 * Centralized error and validation messages for consistency and i18n readiness.
 */
export declare const Messages: {
    readonly Auth: {
        readonly INVALID_CREDENTIALS: "Invalid email or password";
        readonly EMAIL_TAKEN: "Email already registered";
        readonly ACCOUNT_DEACTIVATED: "Account is deactivated";
        readonly TOKEN_REQUIRED: "Access token required";
        readonly TOKEN_INVALID: "Invalid or expired token";
    };
    readonly NotFound: {
        readonly USER: "User not found";
        readonly TRAINER: "Trainer not found";
        readonly TRAINER_PROFILE: "Trainer profile not found";
        readonly PROGRAM: "Program not found";
        readonly MEMBERSHIP: "Membership not found";
        readonly BOOKING: "Booking not found";
        readonly SCHEDULE: "Schedule not found";
        readonly CONTACT: "Contact not found";
    };
    readonly Conflict: {
        readonly SLOT_TAKEN: "Time slot already booked";
    };
    readonly Validation: {
        readonly IMAGE_TYPES: "Only images (JPEG, PNG, WebP, GIF) are allowed";
    };
};
//# sourceMappingURL=messages.d.ts.map