import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { ApiError } from '../utils/ApiError';
import { Messages } from '../constants/messages';
import { User, type IUser, type UserRole } from '../models';

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: IUser;
}

export async function authenticate(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return next(ApiError.unauthorized(Messages.Auth.TOKEN_REQUIRED));
    }

    const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
    const user = await User.findById(decoded.userId);

    if (!user) {
      return next(ApiError.unauthorized(Messages.Auth.INVALID_CREDENTIALS));
    }

    if (!user.isActive) {
      return next(ApiError.unauthorized(Messages.Auth.ACCOUNT_DEACTIVATED));
    }

    req.user = user;
    next();
  } catch {
    next(ApiError.unauthorized(Messages.Auth.TOKEN_INVALID));
  }
}

export function authorize(...roles: UserRole[]) {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(ApiError.unauthorized());
    }
    if (!roles.includes(req.user.role)) {
      return next(ApiError.forbidden('Insufficient permissions'));
    }
    next();
  };
}
