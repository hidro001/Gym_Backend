import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { User } from '../models';
import { ApiError } from '../utils/ApiError';
import { Messages } from '../constants/messages';
import type { RegisterInput, LoginInput } from '../validators';
import type { IUser, UserRole } from '../models/User';
import type { JwtPayload } from '../middlewares/auth';

const SALT_ROUNDS = 12;

export async function register(input: RegisterInput): Promise<{ user: IUser; token: string }> {
  const existing = await User.findOne({ email: input.email.toLowerCase() });
  if (existing) {
    throw ApiError.conflict(Messages.Auth.EMAIL_TAKEN);
  }

  const hashedPassword = await bcrypt.hash(input.password, SALT_ROUNDS);
  const user = await User.create({
    email: input.email.toLowerCase(),
    password: hashedPassword,
    firstName: input.firstName,
    lastName: input.lastName,
    role: input.role ?? 'member',
  });

  const token = generateToken(user);
  const userObj = user.toObject() as unknown as Record<string, unknown>;
  delete userObj.password;
  return { user: userObj as unknown as IUser, token };
}

export async function login(input: LoginInput): Promise<{ user: IUser; token: string }> {
  const user = await User.findOne({ email: input.email.toLowerCase() }).select('+password');
  if (!user) {
    throw ApiError.unauthorized(Messages.Auth.INVALID_CREDENTIALS);
  }

  const valid = await bcrypt.compare(input.password, user.password);
  if (!valid) {
    throw ApiError.unauthorized(Messages.Auth.INVALID_CREDENTIALS);
  }

  if (!user.isActive) {
    throw ApiError.unauthorized(Messages.Auth.ACCOUNT_DEACTIVATED);
  }

  const token = generateToken(user);
  const userObj = user.toObject() as unknown as Record<string, unknown>;
  delete userObj.password;
  return { user: userObj as unknown as IUser, token };
}

export function generateToken(user: { _id: unknown; email: string; role: UserRole }): string {
  const payload: JwtPayload = {
    userId: String(user._id),
    email: user.email,
    role: user.role,
  };
  return jwt.sign(payload, config.jwt.secret, { expiresIn: config.jwt.expiresIn } as jwt.SignOptions);
}

export async function comparePassword(userId: string, plainPassword: string): Promise<boolean> {
  const user = await User.findById(userId).select('+password');
  if (!user) return false;
  return bcrypt.compare(plainPassword, user.password);
}

export async function updatePassword(userId: string, newPassword: string): Promise<void> {
  const hashed = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await User.findByIdAndUpdate(userId, { password: hashed });
}
