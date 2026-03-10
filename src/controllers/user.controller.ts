import { Response } from 'express';
import * as userService from '../services/user.service';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import { Messages } from '../constants/messages';
import type { AuthRequest } from '../middlewares/auth';

export const getUsers = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { role, isActive, search, page, limit } = req.query;
  const result = await userService.getUsers({
    role: role as string,
    isActive: isActive === 'true' ? true : isActive === 'false' ? false : undefined,
    search: search as string,
    page: page ? Number(page) : undefined,
    limit: limit ? Number(limit) : undefined,
  });
  res.json({ success: true, ...result });
});

export const getUserById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await userService.getUserById(req.params.id);
  if (!user) throw ApiError.notFound(Messages.NotFound.USER);
  res.json({ success: true, user });
});

export const updateProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) return;
  const user = await userService.updateUserProfile(req.user._id.toString(), req.body);
  res.json({ success: true, user });
});

export const updateUser = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await userService.updateUserByAdmin(req.params.id, req.body);
  res.json({ success: true, user });
});

export const getTrainerProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const trainer = await userService.getTrainerProfile(req.params.userId);
  res.json({ success: true, trainer });
});

export const getMyTrainerProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) return;
  const trainer = await userService.getOrCreateTrainerProfile(req.user._id.toString());
  res.json({ success: true, trainer });
});

export const updateMyTrainerProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) return;
  const trainer = await userService.updateTrainerProfile(req.user._id.toString(), req.body);
  res.json({ success: true, trainer });
});
