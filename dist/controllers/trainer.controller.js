"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTrainers = void 0;
const models_1 = require("../models");
const asyncHandler_1 = require("../utils/asyncHandler");
exports.getTrainers = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const availableOnly = req.query.available !== 'false';
    const query = availableOnly ? { isAvailable: true } : {};
    const trainers = await models_1.Trainer.find(query)
        .populate('userId', 'firstName lastName email avatar')
        .lean();
    res.json({ success: true, trainers });
});
//# sourceMappingURL=trainer.controller.js.map