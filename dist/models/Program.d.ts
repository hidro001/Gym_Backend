import mongoose, { Document } from 'mongoose';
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
export declare const Program: mongoose.Model<IProgram, {}, {}, {}, mongoose.Document<unknown, {}, IProgram, {}, {}> & IProgram & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Program.d.ts.map