import mongoose, { Document } from 'mongoose';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export interface IBooking extends Document {
    memberId: mongoose.Types.ObjectId;
    trainerId: mongoose.Types.ObjectId;
    programId?: mongoose.Types.ObjectId;
    date: Date;
    startTime: string;
    endTime: string;
    status: BookingStatus;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Booking: mongoose.Model<IBooking, {}, {}, {}, mongoose.Document<unknown, {}, IBooking, {}, {}> & IBooking & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Booking.d.ts.map