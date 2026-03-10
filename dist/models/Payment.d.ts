import mongoose, { Document } from 'mongoose';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export interface IPayment extends Document {
    userId: mongoose.Types.ObjectId;
    membershipId?: mongoose.Types.ObjectId;
    amount: number;
    currency: string;
    status: PaymentStatus;
    paymentMethod: string;
    stripePaymentId?: string;
    metadata?: Record<string, unknown>;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Payment: mongoose.Model<IPayment, {}, {}, {}, mongoose.Document<unknown, {}, IPayment, {}, {}> & IPayment & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Payment.d.ts.map