import type { IBooking } from '../models/Booking';
export interface BookingFilters {
    memberId?: string;
    trainerId?: string;
    status?: string;
    from?: string;
    to?: string;
    page?: number;
    limit?: number;
}
export interface PaginatedBookings {
    data: IBooking[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare function createBooking(memberId: string, data: {
    trainerId: string;
    programId?: string;
    date: string | Date;
    startTime: string;
    endTime: string;
    notes?: string;
}): Promise<IBooking>;
export declare function getBookings(filters: BookingFilters): Promise<PaginatedBookings>;
export declare function getBookingById(id: string): Promise<IBooking | null>;
export declare function updateBooking(id: string, updates: {
    status?: string;
    date?: Date;
    startTime?: string;
    endTime?: string;
    notes?: string;
}, actorRole: string, actorId: string): Promise<IBooking>;
//# sourceMappingURL=booking.service.d.ts.map