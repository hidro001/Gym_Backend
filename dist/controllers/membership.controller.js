"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyMembership = exports.purchaseMembership = exports.updateMembership = exports.createMembership = exports.getMembershipById = exports.getMemberships = void 0;
const membershipService = __importStar(require("../services/membership.service"));
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiError_1 = require("../utils/ApiError");
exports.getMemberships = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const activeOnly = req.query.active !== 'false';
    const memberships = await membershipService.getMemberships(activeOnly);
    res.json({ success: true, memberships });
});
exports.getMembershipById = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const membership = await membershipService.getMembershipById(req.params.id);
    if (!membership)
        throw ApiError_1.ApiError.notFound('Membership not found');
    res.json({ success: true, membership });
});
exports.createMembership = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const membership = await membershipService.createMembership(req.body);
    res.status(201).json({ success: true, membership });
});
exports.updateMembership = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const membership = await membershipService.updateMembership(req.params.id, req.body);
    res.json({ success: true, membership });
});
exports.purchaseMembership = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user)
        return;
    const { membershipId, paymentMethod } = req.body;
    const result = await membershipService.purchaseMembership(req.user._id.toString(), membershipId, paymentMethod);
    res.status(201).json({ success: true, ...result });
});
exports.getMyMembership = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user)
        return;
    const active = await membershipService.getActiveMembershipForUser(req.user._id.toString());
    res.json({ success: true, membership: active });
});
//# sourceMappingURL=membership.controller.js.map