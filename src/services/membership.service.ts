import { Membership, Payment } from '../models';
import { ApiError } from '../utils/ApiError';
import { assertFound } from '../utils/assertFound';
import { Messages } from '../constants/messages';
import type { IMembership } from '../models/Membership';

export interface PaginatedMemberships {
  data: IMembership[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function getMemberships(activeOnly = true): Promise<IMembership[]> {
  const query = activeOnly ? { isActive: true } : {};
  const list = await Membership.find(query).sort({ price: 1 }).lean();
  return list as unknown as IMembership[];
}

export async function getMembershipById(id: string): Promise<IMembership | null> {
  const membership = await Membership.findById(id).lean();
  return membership as IMembership | null;
}

export async function createMembership(data: {
  name: string;
  description: string;
  price: number;
  durationDays: number;
  features?: string[];
}): Promise<IMembership> {
  const membership = await Membership.create(data);
  return membership.toObject() as IMembership;
}

export async function updateMembership(
  id: string,
  updates: Partial<{
    name: string;
    description: string;
    price: number;
    durationDays: number;
    features: string[];
    isActive: boolean;
  }>
): Promise<IMembership> {
  const membership = await Membership.findByIdAndUpdate(id, { $set: updates }, { new: true }).lean();
  assertFound(membership, Messages.NotFound.MEMBERSHIP);
  return membership as unknown as IMembership;
}

export async function purchaseMembership(
  userId: string,
  membershipId: string,
  paymentMethod: string
): Promise<{ payment: unknown }> {
  const membership = await Membership.findById(membershipId);
  assertFound(membership, Messages.NotFound.MEMBERSHIP);
  if (!membership.isActive) throw ApiError.badRequest('Membership is no longer available');

  const payment = await Payment.create({
    userId,
    membershipId,
    amount: membership.price,
    currency: 'USD',
    status: 'completed',
    paymentMethod,
  });

  return { payment };
}

export async function getActiveMembershipForUser(userId: string) {
  const payment = await Payment.findOne({
    userId,
    membershipId: { $exists: true, $ne: null },
    status: 'completed',
  })
    .sort({ createdAt: -1 })
    .populate('membershipId')
    .lean();

  if (!payment?.membershipId) return null;
  const membership = payment.membershipId as unknown as IMembership;
  const startDate = new Date((payment as { createdAt: Date }).createdAt);
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + membership.durationDays);
  return {
    membership,
    startDate,
    endDate,
    isActive: endDate > new Date(),
  };
}
