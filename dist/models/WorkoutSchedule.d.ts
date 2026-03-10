import mongoose, { Document } from 'mongoose';
export interface IWorkoutSchedule extends Document {
    programId: mongoose.Types.ObjectId;
    trainerId: mongoose.Types.ObjectId;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    capacity: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const WorkoutSchedule: mongoose.Model<IWorkoutSchedule, {}, {}, {}, mongoose.Document<unknown, {}, IWorkoutSchedule, {}, {}> & IWorkoutSchedule & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=WorkoutSchedule.d.ts.map