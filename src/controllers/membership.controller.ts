import { Response } from 'express';
import * as membershipService from '../services/membership.service';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import type { AuthRequest } from '../middlewares/auth';

export const getMemberships = asyncHandler(async (req: AuthRequest, res: Response) => {
  const activeOnly = req.query.active !== 'false';
  const memberships = await membershipService.getMemberships(activeOnly);
  res.json({ success: true, memberships });
});

export const getMembershipById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const membership = await membershipService.getMembershipById(req.params.id);
  if (!membership) throw ApiError.notFound('Membership not found');
  res.json({ success: true, membership });
});

export const createMembership = asyncHandler(async (req: AuthRequest, res: Response) => {
  const membership = await membershipService.createMembership(req.body);
  res.status(201).json({ success: true, membership });
});

export const updateMembership = asyncHandler(async (req: AuthRequest, res: Response) => {
  const membership = await membershipService.updateMembership(req.params.id, req.body);
  res.json({ success: true, membership });
});

export const purchaseMembership = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) return;
  const { membershipId, paymentMethod } = req.body;
  const result = await membershipService.purchaseMembership(
    req.user._id.toString(),
    membershipId,
    paymentMethod
  );
  res.status(201).json({ success: true, ...result });
});

export const getMyMembership = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) return;
  const active = await membershipService.getActiveMembershipForUser(req.user._id.toString());
  res.json({ success: true, membership: active });
});
