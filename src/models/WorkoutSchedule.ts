import mongoose, { Document, Schema } from 'mongoose';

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

const workoutScheduleSchema = new Schema<IWorkoutSchedule>(
  {
    programId: { type: Schema.Types.ObjectId, ref: 'Program', required: true },
    trainerId: { type: Schema.Types.ObjectId, ref: 'Trainer', required: true },
    dayOfWeek: { type: Number, required: true, min: 0, max: 6 },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    capacity: { type: Number, required: true, min: 1 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

workoutScheduleSchema.index({ programId: 1 });
workoutScheduleSchema.index({ trainerId: 1 });
workoutScheduleSchema.index({ dayOfWeek: 1 });

export const WorkoutSchedule = mongoose.model<IWorkoutSchedule>(
  'WorkoutSchedule',
  workoutScheduleSchema
);
