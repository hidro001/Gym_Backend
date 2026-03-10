import { Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';
import { asyncHandler } from '../utils/asyncHandler';
import type { AuthRequest } from '../middlewares/auth';
import type { RegisterInput, LoginInput } from '../validators';

export const register = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const input = req.body as RegisterInput;
    const { user, token } = await authService.register(input);
    res.status(201).json({ success: true, user, token });
  }
);

export const login = asyncHandler(
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    const input = req.body as LoginInput;
    const { user, token } = await authService.login(input);
    res.json({ success: true, user, token });
  }
);

export const getMe = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    if (!req.user) return;
    const user = req.user.toObject ? req.user.toObject() : req.user;
    const { password: _, ...rest } = user as Record<string, unknown>;
    res.json({ success: true, user: rest });
  }
);
