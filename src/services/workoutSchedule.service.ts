import { WorkoutSchedule } from '../models';
import { assertFound } from '../utils/assertFound';
import { Messages } from '../constants/messages';

export async function getSchedules(filters?: { programId?: string; trainerId?: string; dayOfWeek?: number }) {
  const query: Record<string, unknown> = { isActive: true };
  if (filters?.programId) query.programId = filters.programId;
  if (filters?.trainerId) query.trainerId = filters.trainerId;
  if (filters?.dayOfWeek !== undefined) query.dayOfWeek = filters.dayOfWeek;

  const schedules = await WorkoutSchedule.find(query)
    .populate('programId', 'name duration difficulty')
    .populate('trainerId')
    .sort({ dayOfWeek: 1, startTime: 1 })
    .lean();
  return schedules;
}

export async function createSchedule(data: {
  programId: string;
  trainerId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  capacity: number;
}) {
  const schedule = await WorkoutSchedule.create(data);
  return schedule.toObject();
}

export async function updateSchedule(id: string, updates: Partial<{
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  capacity: number;
  isActive: boolean;
}>) {
  const schedule = await WorkoutSchedule.findByIdAndUpdate(id, { $set: updates }, { new: true }).lean();
  assertFound(schedule, Messages.NotFound.SCHEDULE);
  return schedule;
}
