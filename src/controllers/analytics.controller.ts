import { Response } from 'express';
import * as analyticsService from '../services/analytics.service';
import { asyncHandler } from '../utils/asyncHandler';
import type { AuthRequest } from '../middlewares/auth';

export const getDashboardStats = asyncHandler(async (req: AuthRequest, res: Response) => {
  const stats = await analyticsService.getDashboardStats();
  res.json({ success: true, ...stats });
});
