"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsers = getUsers;
exports.getUserById = getUserById;
exports.updateUserProfile = updateUserProfile;
exports.updateUserByAdmin = updateUserByAdmin;
exports.getTrainerProfile = getTrainerProfile;
exports.getOrCreateTrainerProfile = getOrCreateTrainerProfile;
exports.updateTrainerProfile = updateTrainerProfile;
const models_1 = require("../models");
const assertFound_1 = require("../utils/assertFound");
const messages_1 = require("../constants/messages");
async function getUsers(filters) {
    const page = filters.page ?? 1;
    const limit = Math.min(filters.limit ?? 20, 100);
    const skip = (page - 1) * limit;
    const query = {};
    if (filters.role)
        query.role = filters.role;
    if (typeof filters.isActive === 'boolean')
        query.isActive = filters.isActive;
    if (filters.search) {
        query.$or = [
            { email: { $regex: filters.search, $options: 'i' } },
            { firstName: { $regex: filters.search, $options: 'i' } },
            { lastName: { $regex: filters.search, $options: 'i' } },
        ];
    }
    const [data, total] = await Promise.all([
        models_1.User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
        models_1.User.countDocuments(query),
    ]);
    return {
        data: data,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
}
async function getUserById(id) {
    const user = await models_1.User.findById(id).select('-password').lean();
    return user;
}
async function updateUserProfile(userId, updates) {
    const user = await models_1.User.findByIdAndUpdate(userId, { $set: updates }, { new: true, runValidators: true })
        .select('-password')
        .lean();
    (0, assertFound_1.assertFound)(user, messages_1.Messages.NotFound.USER);
    return user;
}
async function updateUserByAdmin(userId, updates) {
    const user = await models_1.User.findByIdAndUpdate(userId, { $set: updates }, { new: true, runValidators: true })
        .select('-password')
        .lean();
    (0, assertFound_1.assertFound)(user, messages_1.Messages.NotFound.USER);
    return user;
}
async function getTrainerProfile(userId) {
    const trainer = await models_1.Trainer.findOne({ userId }).populate('userId', 'firstName lastName email avatar');
    (0, assertFound_1.assertFound)(trainer, messages_1.Messages.NotFound.TRAINER_PROFILE);
    return trainer;
}
async function getOrCreateTrainerProfile(userId) {
    let trainer = await models_1.Trainer.findOne({ userId }).populate('userId', 'firstName lastName email avatar');
    if (!trainer) {
        trainer = await models_1.Trainer.create({ userId, specialization: '', bio: '', certifications: [] });
        await trainer.populate('userId', 'firstName lastName email avatar');
    }
    return trainer;
}
async function updateTrainerProfile(userId, updates) {
    const trainer = await models_1.Trainer.findOneAndUpdate({ userId }, { $set: updates }, { new: true, runValidators: true })
        .populate('userId', 'firstName lastName email avatar')
        .lean();
    (0, assertFound_1.assertFound)(trainer, messages_1.Messages.NotFound.TRAINER_PROFILE);
    return trainer;
}
//# sourceMappingURL=user.service.js.map