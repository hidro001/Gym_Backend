import { Response } from 'express';
import * as workoutScheduleService from '../services/workoutSchedule.service';
import { asyncHandler } from '../utils/asyncHandler';
import type { AuthRequest } from '../middlewares/auth';

export const getSchedules = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { programId, trainerId, dayOfWeek } = req.query;
  const schedules = await workoutScheduleService.getSchedules({
    programId: programId as string,
    trainerId: trainerId as string,
    dayOfWeek: dayOfWeek !== undefined ? Number(dayOfWeek) : undefined,
  });
  res.json({ success: true, schedules });
});

export const createSchedule = asyncHandler(async (req: AuthRequest, res: Response) => {
  const schedule = await workoutScheduleService.createSchedule(req.body);
  res.status(201).json({ success: true, schedule });
});

export const updateSchedule = asyncHandler(async (req: AuthRequest, res: Response) => {
  const schedule = await workoutScheduleService.updateSchedule(req.params.id, req.body);
  res.json({ success: true, schedule });
});
