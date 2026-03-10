import { Response } from 'express';
import * as contactService from '../services/contact.service';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/ApiError';
import { Messages } from '../constants/messages';
import type { AuthRequest } from '../middlewares/auth';

export const submitContact = asyncHandler(async (req: AuthRequest, res: Response) => {
  const contact = await contactService.createContact(req.body);
  res.status(201).json({ success: true, message: 'Thank you for your message', contact: { id: contact._id } });
});

export const getContacts = asyncHandler(async (req: AuthRequest, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const result = await contactService.getContacts(page, limit);
  res.json({ success: true, ...result });
});

export const markAsRead = asyncHandler(async (req: AuthRequest, res: Response) => {
  const contact = await contactService.markContactAsRead(req.params.id);
  if (!contact) throw ApiError.notFound(Messages.NotFound.CONTACT);
  res.json({ success: true, contact });
});
