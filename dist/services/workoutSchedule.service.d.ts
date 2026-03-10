export declare function getSchedules(filters?: {
    programId?: string;
    trainerId?: string;
    dayOfWeek?: number;
}): Promise<(import("mongoose").FlattenMaps<import("../models").IWorkoutSchedule> & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
})[]>;
export declare function createSchedule(data: {
    programId: string;
    trainerId: string;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    capacity: number;
}): Promise<import("../models").IWorkoutSchedule & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
export declare function updateSchedule(id: string, updates: Partial<{
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    capacity: number;
    isActive: boolean;
}>): Promise<import("mongoose").FlattenMaps<import("../models").IWorkoutSchedule> & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=workoutSchedule.service.d.ts.map