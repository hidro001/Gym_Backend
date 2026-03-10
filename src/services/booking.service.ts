import { Booking, Trainer } from '../models';
import { ApiError } from '../utils/ApiError';
import { assertFound } from '../utils/assertFound';
import { Messages } from '../constants/messages';
import type { IBooking } from '../models/Booking';

export interface BookingFilters {
  memberId?: string;
  trainerId?: string;
  status?: string;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedBookings {
  data: IBooking[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function createBooking(
  memberId: string,
  data: {
    trainerId: string;
    programId?: string;
    date: string | Date;
    startTime: string;
    endTime: string;
    notes?: string;
  }
): Promise<IBooking> {
  const trainer = await Trainer.findById(data.trainerId);
  assertFound(trainer, Messages.NotFound.TRAINER);
  if (!trainer.isAvailable) throw ApiError.badRequest('Trainer is not available for bookings');

  const date = typeof data.date === 'string' ? new Date(data.date) : data.date;
  const conflicting = await Booking.findOne({
    trainerId: data.trainerId,
    date: { $eq: new Date(date.toDateString()) },
    status: { $in: ['pending', 'confirmed'] },
    $or: [
      { startTime: { $lt: data.endTime }, endTime: { $gt: data.startTime } },
    ],
  });

  if (conflicting) {
    throw ApiError.conflict(Messages.Conflict.SLOT_TAKEN);
  }

  const booking = await Booking.create({
    memberId,
    trainerId: data.trainerId,
    programId: data.programId,
    date,
    startTime: data.startTime,
    endTime: data.endTime,
    notes: data.notes,
  });

  return booking.toObject() as IBooking;
}

export async function getBookings(filters: BookingFilters): Promise<PaginatedBookings> {
  const page = filters.page ?? 1;
  const limit = Math.min(filters.limit ?? 20, 100);
  const skip = (page - 1) * limit;

  const query: Record<string, unknown> = {};
  if (filters.memberId) query.memberId = filters.memberId;
  if (filters.trainerId) query.trainerId = filters.trainerId;
  if (filters.status) query.status = filters.status;
  if (filters.from || filters.to) {
    query.date = {};
    if (filters.from) (query.date as Record<string, Date>).$gte = new Date(filters.from);
    if (filters.to) (query.date as Record<string, Date>).$lte = new Date(filters.to);
  }

  const [data, total] = await Promise.all([
    Booking.find(query)
      .populate('memberId', 'firstName lastName email')
      .populate('trainerId')
      .populate('programId', 'name')
      .sort({ date: 1, startTime: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Booking.countDocuments(query),
  ]);

  return {
    data: data as unknown as IBooking[],
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getBookingById(id: string): Promise<IBooking | null> {
  const booking = await Booking.findById(id)
    .populate('memberId', 'firstName lastName email')
    .populate('trainerId')
    .populate('programId', 'name')
    .lean();
  return booking as IBooking | null;
}

export async function updateBooking(
  id: string,
  updates: { status?: string; date?: Date; startTime?: string; endTime?: string; notes?: string },
  actorRole: string,
  actorId: string
): Promise<IBooking> {
  const booking = await Booking.findById(id);
  assertFound(booking, Messages.NotFound.BOOKING);

  if (actorRole === 'member' && String(booking.memberId) !== actorId) {
    throw ApiError.forbidden('You can only update your own bookings');
  }
  if (actorRole === 'trainer') {
    const trainer = await Trainer.findOne({ userId: actorId });
    if (!trainer || String(booking.trainerId) !== String(trainer._id)) {
      throw ApiError.forbidden('You can only update bookings assigned to you');
    }
  }

  Object.assign(booking, updates);
  await booking.save();
  return booking.toObject() as IBooking;
}
