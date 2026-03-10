import mongoose, { Document, Schema } from 'mongoose';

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

const availabilitySchema = new Schema(
  {
    dayOfWeek: { type: Number, required: true, min: 0, max: 6 },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
  },
  { _id: false }
);

const trainerSchema = new Schema<ITrainer>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    specialization: { type: String, required: true },
    bio: { type: String, default: '' },
    certifications: [{ type: String }],
    availability: [availabilitySchema],
    hourlyRate: { type: Number },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

trainerSchema.index({ userId: 1 });
trainerSchema.index({ isAvailable: 1 });

export const Trainer = mongoose.model<ITrainer>('Trainer', trainerSchema);
