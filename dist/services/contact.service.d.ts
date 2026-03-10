import type { IContact } from '../models/Contact';
export declare function createContact(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
}): Promise<IContact>;
export declare function getContacts(page?: number, limit?: number): Promise<{
    data: IContact[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}>;
export declare function markContactAsRead(id: string): Promise<IContact | null>;
//# sourceMappingURL=contact.service.d.ts.map