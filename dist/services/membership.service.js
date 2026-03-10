"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMemberships = getMemberships;
exports.getMembershipById = getMembershipById;
exports.createMembership = createMembership;
exports.updateMembership = updateMembership;
exports.purchaseMembership = purchaseMembership;
exports.getActiveMembershipForUser = getActiveMembershipForUser;
const models_1 = require("../models");
const ApiError_1 = require("../utils/ApiError");
const assertFound_1 = require("../utils/assertFound");
const messages_1 = require("../constants/messages");
async function getMemberships(activeOnly = true) {
    const query = activeOnly ? { isActive: true } : {};
    const list = await models_1.Membership.find(query).sort({ price: 1 }).lean();
    return list;
}
async function getMembershipById(id) {
    const membership = await models_1.Membership.findById(id).lean();
    return membership;
}
async function createMembership(data) {
    const membership = await models_1.Membership.create(data);
    return membership.toObject();
}
async function updateMembership(id, updates) {
    const membership = await models_1.Membership.findByIdAndUpdate(id, { $set: updates }, { new: true }).lean();
    (0, assertFound_1.assertFound)(membership, messages_1.Messages.NotFound.MEMBERSHIP);
    return membership;
}
async function purchaseMembership(userId, membershipId, paymentMethod) {
    const membership = await models_1.Membership.findById(membershipId);
    (0, assertFound_1.assertFound)(membership, messages_1.Messages.NotFound.MEMBERSHIP);
    if (!membership.isActive)
        throw ApiError_1.ApiError.badRequest('Membership is no longer available');
    const payment = await models_1.Payment.create({
        userId,
        membershipId,
        amount: membership.price,
        currency: 'USD',
        status: 'completed',
        paymentMethod,
    });
    return { payment };
}
async function getActiveMembershipForUser(userId) {
    const payment = await models_1.Payment.findOne({
        userId,
        membershipId: { $exists: true, $ne: null },
        status: 'completed',
    })
        .sort({ createdAt: -1 })
        .populate('membershipId')
        .lean();
    if (!payment?.membershipId)
        return null;
    const membership = payment.membershipId;
    const startDate = new Date(payment.createdAt);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + membership.durationDays);
    return {
        membership,
        startDate,
        endDate,
        isActive: endDate > new Date(),
    };
}
//# sourceMappingURL=membership.service.js.map