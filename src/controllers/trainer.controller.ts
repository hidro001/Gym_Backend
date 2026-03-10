import { Response } from 'express';
import { Trainer } from '../models';
import { asyncHandler } from '../utils/asyncHandler';
import type { AuthRequest } from '../middlewares/auth';

export const getTrainers = asyncHandler(async (req: AuthRequest, res: Response) => {
  const availableOnly = req.query.available !== 'false';
  const query = availableOnly ? { isAvailable: true } : {};
  const trainers = await Trainer.find(query)
    .populate('userId', 'firstName lastName email avatar')
    .lean();
  res.json({ success: true, trainers });
});
