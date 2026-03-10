import type { IMembership } from '../models/Membership';
export interface PaginatedMemberships {
    data: IMembership[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare function getMemberships(activeOnly?: boolean): Promise<IMembership[]>;
export declare function getMembershipById(id: string): Promise<IMembership | null>;
export declare function createMembership(data: {
    name: string;
    description: string;
    price: number;
    durationDays: number;
    features?: string[];
}): Promise<IMembership>;
export declare function updateMembership(id: string, updates: Partial<{
    name: string;
    description: string;
    price: number;
    durationDays: number;
    features: string[];
    isActive: boolean;
}>): Promise<IMembership>;
export declare function purchaseMembership(userId: string, membershipId: string, paymentMethod: string): Promise<{
    payment: unknown;
}>;
export declare function getActiveMembershipForUser(userId: string): Promise<{
    membership: IMembership;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
} | null>;
//# sourceMappingURL=membership.service.d.ts.map