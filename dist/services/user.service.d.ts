import type { IUser } from '../models/User';
export interface UserListFilters {
    role?: string;
    isActive?: boolean;
    search?: string;
    page?: number;
    limit?: number;
}
export interface PaginatedResult<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare function getUsers(filters: UserListFilters): Promise<PaginatedResult<IUser>>;
export declare function getUserById(id: string): Promise<IUser | null>;
export declare function updateUserProfile(userId: string, updates: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    avatar?: string;
}): Promise<IUser>;
export declare function updateUserByAdmin(userId: string, updates: {
    role?: string;
    isActive?: boolean;
    firstName?: string;
    lastName?: string;
}): Promise<IUser>;
export declare function getTrainerProfile(userId: string): Promise<import("mongoose").Document<unknown, {}, import("../models").ITrainer, {}, {}> & import("../models").ITrainer & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
export declare function getOrCreateTrainerProfile(userId: string): Promise<import("mongoose").Document<unknown, {}, import("../models").ITrainer, {}, {}> & import("../models").ITrainer & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
export declare function updateTrainerProfile(userId: string, updates: {
    specialization?: string;
    bio?: string;
    certifications?: string[];
    availability?: Array<{
        dayOfWeek: number;
        startTime: string;
        endTime: string;
    }>;
    hourlyRate?: number;
    isAvailable?: boolean;
}): Promise<import("mongoose").FlattenMaps<import("../models").ITrainer> & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=user.service.d.ts.map