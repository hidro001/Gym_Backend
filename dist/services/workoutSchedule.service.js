"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSchedules = getSchedules;
exports.createSchedule = createSchedule;
exports.updateSchedule = updateSchedule;
const models_1 = require("../models");
const assertFound_1 = require("../utils/assertFound");
const messages_1 = require("../constants/messages");
async function getSchedules(filters) {
    const query = { isActive: true };
    if (filters?.programId)
        query.programId = filters.programId;
    if (filters?.trainerId)
        query.trainerId = filters.trainerId;
    if (filters?.dayOfWeek !== undefined)
        query.dayOfWeek = filters.dayOfWeek;
    const schedules = await models_1.WorkoutSchedule.find(query)
        .populate('programId', 'name duration difficulty')
        .populate('trainerId')
        .sort({ dayOfWeek: 1, startTime: 1 })
        .lean();
    return schedules;
}
async function createSchedule(data) {
    const schedule = await models_1.WorkoutSchedule.create(data);
    return schedule.toObject();
}
async function updateSchedule(id, updates) {
    const schedule = await models_1.WorkoutSchedule.findByIdAndUpdate(id, { $set: updates }, { new: true }).lean();
    (0, assertFound_1.assertFound)(schedule, messages_1.Messages.NotFound.SCHEDULE);
    return schedule;
}
//# sourceMappingURL=workoutSchedule.service.js.map