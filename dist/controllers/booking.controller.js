"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBooking = exports.getBookingById = exports.getBookings = exports.createBooking = void 0;
const bookingService = __importStar(require("../services/booking.service"));
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiError_1 = require("../utils/ApiError");
const messages_1 = require("../constants/messages");
exports.createBooking = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user)
        return;
    const { trainerId, programId, date, startTime, endTime, notes } = req.body;
    const booking = await bookingService.createBooking(req.user._id.toString(), {
        trainerId,
        programId,
        date,
        startTime,
        endTime,
        notes,
    });
    res.status(201).json({ success: true, booking });
});
exports.getBookings = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { memberId, trainerId, status, from, to, page, limit } = req.query;
    let resolvedMemberId = memberId;
    let resolvedTrainerId = trainerId;
    if (req.user?.role === 'member')
        resolvedMemberId = req.user._id.toString();
    if (req.user?.role === 'trainer') {
        const { Trainer } = await Promise.resolve().then(() => __importStar(require('../models')));
        const trainer = await Trainer.findOne({ userId: req.user._id });
        if (trainer)
            resolvedTrainerId = trainer._id.toString();
    }
    const result = await bookingService.getBookings({
        memberId: resolvedMemberId,
        trainerId: resolvedTrainerId,
        status: status,
        from: from,
        to: to,
        page: page ? Number(page) : undefined,
        limit: limit ? Number(limit) : undefined,
    });
    res.json({ success: true, ...result });
});
exports.getBookingById = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const booking = await bookingService.getBookingById(req.params.id);
    if (!booking)
        throw ApiError_1.ApiError.notFound(messages_1.Messages.NotFound.BOOKING);
    res.json({ success: true, booking });
});
exports.updateBooking = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user)
        return;
    const booking = await bookingService.updateBooking(req.params.id, req.body, req.user.role, req.user._id.toString());
    res.json({ success: true, booking });
});
//# sourceMappingURL=booking.controller.js.map