import mongoose, { Document, Schema } from 'mongoose';

export interface IProgram extends Document {
  name: string;
  description: string;
  image?: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const programSchema = new Schema<IProgram>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String },
    duration: { type: Number, required: true },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    category: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

programSchema.index({ category: 1 });
programSchema.index({ isActive: 1 });

export const Program = mongoose.model<IProgram>('Program', programSchema);
