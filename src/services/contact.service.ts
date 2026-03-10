import { Contact } from '../models';
import type { IContact } from '../models/Contact';

export async function createContact(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<IContact> {
  const contact = await Contact.create(data);
  return contact.toObject() as IContact;
}

export async function getContacts(page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    Contact.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Contact.countDocuments(),
  ]);
  return {
    data: data as unknown as IContact[],
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function markContactAsRead(id: string): Promise<IContact | null> {
  const contact = await Contact.findByIdAndUpdate(id, { isRead: true }, { new: true }).lean();
  return contact as IContact | null;
}
