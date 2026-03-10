"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Messages = void 0;
/**
 * Centralized error and validation messages for consistency and i18n readiness.
 */
exports.Messages = {
    Auth: {
        INVALID_CREDENTIALS: 'Invalid email or password',
        EMAIL_TAKEN: 'Email already registered',
        ACCOUNT_DEACTIVATED: 'Account is deactivated',
        TOKEN_REQUIRED: 'Access token required',
        TOKEN_INVALID: 'Invalid or expired token',
    },
    NotFound: {
        USER: 'User not found',
        TRAINER: 'Trainer not found',
        TRAINER_PROFILE: 'Trainer profile not found',
        PROGRAM: 'Program not found',
        MEMBERSHIP: 'Membership not found',
        BOOKING: 'Booking not found',
        SCHEDULE: 'Schedule not found',
        CONTACT: 'Contact not found',
    },
    Conflict: {
        SLOT_TAKEN: 'Time slot already booked',
    },
    Validation: {
        IMAGE_TYPES: 'Only images (JPEG, PNG, WebP, GIF) are allowed',
    },
};
//# sourceMappingURL=messages.js.map