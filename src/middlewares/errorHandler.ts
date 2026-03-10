import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/ApiError';
import { config } from '../config';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({ success: false, message: err.message });
    return;
  }

  if (err.name === 'ValidationError') {
    res.status(400).json({ success: false, message: err.message });
    return;
  }

  const statusCode = 500;
  const message =
    config.env === 'production' ? 'Internal server error' : err.message;

  if (config.env !== 'production') {
    console.error(err);
  }

  res.status(statusCode).json({ success: false, message });
}
