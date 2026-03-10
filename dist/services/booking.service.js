"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBooking = createBooking;
exports.getBookings = getBookings;
exports.getBookingById = getBookingById;
exports.updateBooking = updateBooking;
const models_1 = require("../models");
const ApiError_1 = require("../utils/ApiError");
const assertFound_1 = require("../utils/assertFound");
const messages_1 = require("../constants/messages");
async function createBooking(memberId, data) {
    const trainer = await models_1.Trainer.findById(data.trainerId);
    (0, assertFound_1.assertFound)(trainer, messages_1.Messages.NotFound.TRAINER);
    if (!trainer.isAvailable)
        throw ApiError_1.ApiError.badRequest('Trainer is not available for bookings');
    const date = typeof data.date === 'string' ? new Date(data.date) : data.date;
    const conflicting = await models_1.Booking.findOne({
        trainerId: data.trainerId,
        date: { $eq: new Date(date.toDateString()) },
        status: { $in: ['pending', 'confirmed'] },
        $or: [
            { startTime: { $lt: data.endTime }, endTime: { $gt: data.startTime } },
        ],
    });
    if (conflicting) {
        throw ApiError_1.ApiError.conflict(messages_1.Messages.Conflict.SLOT_TAKEN);
    }
    const booking = await models_1.Booking.create({
        memberId,
        trainerId: data.trainerId,
        programId: data.programId,
        date,
        startTime: data.startTime,
        endTime: data.endTime,
        notes: data.notes,
    });
    return booking.toObject();
}
async function getBookings(filters) {
    const page = filters.page ?? 1;
    const limit = Math.min(filters.limit ?? 20, 100);
    const skip = (page - 1) * limit;
    const query = {};
    if (filters.memberId)
        query.memberId = filters.memberId;
    if (filters.trainerId)
        query.trainerId = filters.trainerId;
    if (filters.status)
        query.status = filters.status;
    if (filters.from || filters.to) {
        query.date = {};
        if (filters.from)
            query.date.$gte = new Date(filters.from);
        if (filters.to)
            query.date.$lte = new Date(filters.to);
    }
    const [data, total] = await Promise.all([
        models_1.Booking.find(query)
            .populate('memberId', 'firstName lastName email')
            .populate('trainerId')
            .populate('programId', 'name')
            .sort({ date: 1, startTime: 1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        models_1.Booking.countDocuments(query),
    ]);
    return {
        data: data,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
}
async function getBookingById(id) {
    const booking = await models_1.Booking.findById(id)
        .populate('memberId', 'firstName lastName email')
        .populate('trainerId')
        .populate('programId', 'name')
        .lean();
    return booking;
}
async function updateBooking(id, updates, actorRole, actorId) {
    const booking = await models_1.Booking.findById(id);
    (0, assertFound_1.assertFound)(booking, messages_1.Messages.NotFound.BOOKING);
    if (actorRole === 'member' && String(booking.memberId) !== actorId) {
        throw ApiError_1.ApiError.forbidden('You can only update your own bookings');
    }
    if (actorRole === 'trainer') {
        const trainer = await models_1.Trainer.findOne({ userId: actorId });
        if (!trainer || String(booking.trainerId) !== String(trainer._id)) {
            throw ApiError_1.ApiError.forbidden('You can only update bookings assigned to you');
        }
    }
    Object.assign(booking, updates);
    await booking.save();
    return booking.toObject();
}
//# sourceMappingURL=booking.service.js.map