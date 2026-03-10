import { Response } from 'express';
import * as uploadService from '../services/upload.service';
import { asyncHandler } from '../utils/asyncHandler';
import type { AuthRequest } from '../middlewares/auth';

export const uploadImage = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const folder = (req.body.folder as string) || 'general';
  const result = await uploadService.uploadImage(req.file, folder);
  res.json({ success: true, ...result });
});
