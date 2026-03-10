"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./auth.routes"));
const user_routes_1 = __importDefault(require("./user.routes"));
const booking_routes_1 = __importDefault(require("./booking.routes"));
const membership_routes_1 = __importDefault(require("./membership.routes"));
const program_routes_1 = __importDefault(require("./program.routes"));
const contact_routes_1 = __importDefault(require("./contact.routes"));
const workoutSchedule_routes_1 = __importDefault(require("./workoutSchedule.routes"));
const analytics_routes_1 = __importDefault(require("./analytics.routes"));
const upload_routes_1 = __importDefault(require("./upload.routes"));
const trainer_routes_1 = __importDefault(require("./trainer.routes"));
const router = (0, express_1.Router)();
router.use('/auth', auth_routes_1.default);
router.use('/trainers', trainer_routes_1.default);
router.use('/users', user_routes_1.default);
router.use('/bookings', booking_routes_1.default);
router.use('/memberships', membership_routes_1.default);
router.use('/programs', program_routes_1.default);
router.use('/contact', contact_routes_1.default);
router.use('/workout-schedules', workoutSchedule_routes_1.default);
router.use('/analytics', analytics_routes_1.default);
router.use('/upload', upload_routes_1.default);
router.get('/health', (_req, res) => {
    res.json({ success: true, message: 'OK', timestamp: new Date().toISOString() });
});
exports.default = router;
//# sourceMappingURL=index.js.map