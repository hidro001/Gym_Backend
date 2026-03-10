import { Response } from 'express';
import * as bookingService from '../services/booking.service';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import { Messages } from '../constants/messages';
import type { AuthRequest } from '../middlewares/auth';

export const createBooking = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) return;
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

export const getBookings = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { memberId, trainerId, status, from, to, page, limit } = req.query;
  let resolvedMemberId = memberId as string | undefined;
  let resolvedTrainerId = trainerId as string | undefined;
  if (req.user?.role === 'member') resolvedMemberId = req.user._id.toString();
  if (req.user?.role === 'trainer') {
    const { Trainer } = await import('../models');
    const trainer = await Trainer.findOne({ userId: req.user!._id });
    if (trainer) resolvedTrainerId = trainer._id.toString();
  }
  const result = await bookingService.getBookings({
    memberId: resolvedMemberId,
    trainerId: resolvedTrainerId,
    status: status as string,
    from: from as string,
    to: to as string,
    page: page ? Number(page) : undefined,
    limit: limit ? Number(limit) : undefined,
  });
  res.json({ success: true, ...result });
});

export const getBookingById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const booking = await bookingService.getBookingById(req.params.id);
  if (!booking) throw ApiError.notFound(Messages.NotFound.BOOKING);
  res.json({ success: true, booking });
});

export const updateBooking = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) return;
  const booking = await bookingService.updateBooking(
    req.params.id,
    req.body,
    req.user.role,
    req.user._id.toString()
  );
  res.json({ success: true, booking });
});
