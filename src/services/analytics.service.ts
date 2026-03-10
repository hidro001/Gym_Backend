import { User, Booking, Payment, Membership } from '../models';
import type { UserRole } from '../models/User';

export async function getDashboardStats() {
  const [totalMembers, totalTrainers, totalBookings, recentPayments, bookingsByStatus] =
    await Promise.all([
      User.countDocuments({ role: 'member', isActive: true }),
      User.countDocuments({ role: 'trainer', isActive: true }),
      Booking.countDocuments(),
      Payment.find({ status: 'completed' })
        .sort({ createdAt: -1 })
        .limit(10)
        .populate('userId', 'firstName lastName')
        .populate('membershipId', 'name')
        .lean(),
      Booking.aggregate([
        { $match: {} },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
    ]);

  const revenueResult = await Payment.aggregate([
    { $match: { status: 'completed' } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);
  const totalRevenue = revenueResult[0]?.total ?? 0;

  const statusCounts = Object.fromEntries(
    bookingsByStatus.map((s: { _id: string; count: number }) => [s._id, s.count])
  );

  return {
    totalMembers,
    totalTrainers,
    totalBookings,
    totalRevenue,
    bookingsByStatus: statusCounts,
    recentPayments,
  };
}
