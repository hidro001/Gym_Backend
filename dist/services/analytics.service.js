"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = getDashboardStats;
const models_1 = require("../models");
async function getDashboardStats() {
    const [totalMembers, totalTrainers, totalBookings, recentPayments, bookingsByStatus] = await Promise.all([
        models_1.User.countDocuments({ role: 'member', isActive: true }),
        models_1.User.countDocuments({ role: 'trainer', isActive: true }),
        models_1.Booking.countDocuments(),
        models_1.Payment.find({ status: 'completed' })
            .sort({ createdAt: -1 })
            .limit(10)
            .populate('userId', 'firstName lastName')
            .populate('membershipId', 'name')
            .lean(),
        models_1.Booking.aggregate([
            { $match: {} },
            { $group: { _id: '$status', count: { $sum: 1 } } },
        ]),
    ]);
    const revenueResult = await models_1.Payment.aggregate([
        { $match: { status: 'completed' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const totalRevenue = revenueResult[0]?.total ?? 0;
    const statusCounts = Object.fromEntries(bookingsByStatus.map((s) => [s._id, s.count]));
    return {
        totalMembers,
        totalTrainers,
        totalBookings,
        totalRevenue,
        bookingsByStatus: statusCounts,
        recentPayments,
    };
}
//# sourceMappingURL=analytics.service.js.map