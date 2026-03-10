import mongoose, { Document } from 'mongoose';
export interface IMembership extends Document {
    name: string;
    description: string;
    price: number;
    durationDays: number;
    features: string[];
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Membership: mongoose.Model<IMembership, {}, {}, {}, mongoose.Document<unknown, {}, IMembership, {}, {}> & IMembership & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Membership.d.ts.map