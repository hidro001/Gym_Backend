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
exports.updateMyTrainerProfile = exports.getMyTrainerProfile = exports.getTrainerProfile = exports.updateUser = exports.updateProfile = exports.getUserById = exports.getUsers = void 0;
const userService = __importStar(require("../services/user.service"));
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiError_1 = require("../utils/ApiError");
const messages_1 = require("../constants/messages");
exports.getUsers = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { role, isActive, search, page, limit } = req.query;
    const result = await userService.getUsers({
        role: role,
        isActive: isActive === 'true' ? true : isActive === 'false' ? false : undefined,
        search: search,
        page: page ? Number(page) : undefined,
        limit: limit ? Number(limit) : undefined,
    });
    res.json({ success: true, ...result });
});
exports.getUserById = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    if (!user)
        throw ApiError_1.ApiError.notFound(messages_1.Messages.NotFound.USER);
    res.json({ success: true, user });
});
exports.updateProfile = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user)
        return;
    const user = await userService.updateUserProfile(req.user._id.toString(), req.body);
    res.json({ success: true, user });
});
exports.updateUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const user = await userService.updateUserByAdmin(req.params.id, req.body);
    res.json({ success: true, user });
});
exports.getTrainerProfile = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const trainer = await userService.getTrainerProfile(req.params.userId);
    res.json({ success: true, trainer });
});
exports.getMyTrainerProfile = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user)
        return;
    const trainer = await userService.getOrCreateTrainerProfile(req.user._id.toString());
    res.json({ success: true, trainer });
});
exports.updateMyTrainerProfile = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user)
        return;
    const trainer = await userService.updateTrainerProfile(req.user._id.toString(), req.body);
    res.json({ success: true, trainer });
});
//# sourceMappingURL=user.controller.js.map