import { User, Trainer } from '../models';
import { assertFound } from '../utils/assertFound';
import { Messages } from '../constants/messages';
import type { IUser } from '../models/User';

export interface UserListFilters {
  role?: string;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function getUsers(filters: UserListFilters): Promise<PaginatedResult<IUser>> {
  const page = filters.page ?? 1;
  const limit = Math.min(filters.limit ?? 20, 100);
  const skip = (page - 1) * limit;

  const query: Record<string, unknown> = {};
  if (filters.role) query.role = filters.role;
  if (typeof filters.isActive === 'boolean') query.isActive = filters.isActive;
  if (filters.search) {
    query.$or = [
      { email: { $regex: filters.search, $options: 'i' } },
      { firstName: { $regex: filters.search, $options: 'i' } },
      { lastName: { $regex: filters.search, $options: 'i' } },
    ];
  }

  const [data, total] = await Promise.all([
    User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    User.countDocuments(query),
  ]);

  return {
    data: data as unknown as IUser[],
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getUserById(id: string): Promise<IUser | null> {
  const user = await User.findById(id).select('-password').lean();
  return user as IUser | null;
}

export async function updateUserProfile(
  userId: string,
  updates: { firstName?: string; lastName?: string; phone?: string; avatar?: string }
): Promise<IUser> {
  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updates },
    { new: true, runValidators: true }
  )
    .select('-password')
    .lean();

  assertFound(user, Messages.NotFound.USER);
  return user as unknown as IUser;
}

export async function updateUserByAdmin(
  userId: string,
  updates: { role?: string; isActive?: boolean; firstName?: string; lastName?: string }
): Promise<IUser> {
  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updates },
    { new: true, runValidators: true }
  )
    .select('-password')
    .lean();

  assertFound(user, Messages.NotFound.USER);
  return user as unknown as IUser;
}

export async function getTrainerProfile(userId: string) {
  const trainer = await Trainer.findOne({ userId }).populate('userId', 'firstName lastName email avatar');
  assertFound(trainer, Messages.NotFound.TRAINER_PROFILE);
  return trainer;
}

export async function getOrCreateTrainerProfile(userId: string) {
  let trainer = await Trainer.findOne({ userId }).populate('userId', 'firstName lastName email avatar');
  if (!trainer) {
    trainer = await Trainer.create({ userId, specialization: '', bio: '', certifications: [] });
    await trainer.populate('userId', 'firstName lastName email avatar');
  }
  return trainer;
}

export async function updateTrainerProfile(
  userId: string,
  updates: {
    specialization?: string;
    bio?: string;
    certifications?: string[];
    availability?: Array<{ dayOfWeek: number; startTime: string; endTime: string }>;
    hourlyRate?: number;
    isAvailable?: boolean;
  }
) {
  const trainer = await Trainer.findOneAndUpdate(
    { userId },
    { $set: updates },
    { new: true, runValidators: true }
  )
    .populate('userId', 'firstName lastName email avatar')
    .lean();
  assertFound(trainer, Messages.NotFound.TRAINER_PROFILE);
  return trainer;
}
