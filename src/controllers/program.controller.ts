import { Response } from 'express';
import * as programService from '../services/program.service';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import type { AuthRequest } from '../middlewares/auth';

export const getPrograms = asyncHandler(async (req: AuthRequest, res: Response) => {
  const activeOnly = req.query.active !== 'false';
  const programs = await programService.getPrograms(activeOnly);
  res.json({ success: true, programs });
});

export const getProgramById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const program = await programService.getProgramById(req.params.id);
  if (!program) throw ApiError.notFound('Program not found');
  res.json({ success: true, program });
});

export const createProgram = asyncHandler(async (req: AuthRequest, res: Response) => {
  const program = await programService.createProgram(req.body);
  res.status(201).json({ success: true, program });
});

export const updateProgram = asyncHandler(async (req: AuthRequest, res: Response) => {
  const program = await programService.updateProgram(req.params.id, req.body);
  res.json({ success: true, program });
});

export const deleteProgram = asyncHandler(async (req: AuthRequest, res: Response) => {
  await programService.deleteProgram(req.params.id);
  res.status(204).send();
});
