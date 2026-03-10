import mongoose, { Document } from 'mongoose';
export interface ITrainer extends Document {
    userId: mongoose.Types.ObjectId;
    specialization: string;
    bio: string;
    certifications: string[];
    availability: Array<{
        dayOfWeek: number;
        startTime: string;
        endTime: string;
    }>;
    hourlyRate?: number;
    isAvailable: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Trainer: mongoose.Model<ITrainer, {}, {}, {}, mongoose.Document<unknown, {}, ITrainer, {}, {}> & ITrainer & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Trainer.d.ts.map