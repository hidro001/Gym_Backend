"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
exports.generateToken = generateToken;
exports.comparePassword = comparePassword;
exports.updatePassword = updatePassword;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const models_1 = require("../models");
const ApiError_1 = require("../utils/ApiError");
const messages_1 = require("../constants/messages");
const SALT_ROUNDS = 12;
async function register(input) {
    const existing = await models_1.User.findOne({ email: input.email.toLowerCase() });
    if (existing) {
        throw ApiError_1.ApiError.conflict(messages_1.Messages.Auth.EMAIL_TAKEN);
    }
    const hashedPassword = await bcryptjs_1.default.hash(input.password, SALT_ROUNDS);
    const user = await models_1.User.create({
        email: input.email.toLowerCase(),
        password: hashedPassword,
        firstName: input.firstName,
        lastName: input.lastName,
        role: input.role ?? 'member',
    });
    const token = generateToken(user);
    const userObj = user.toObject();
    delete userObj.password;
    return { user: userObj, token };
}
async function login(input) {
    const user = await models_1.User.findOne({ email: input.email.toLowerCase() }).select('+password');
    if (!user) {
        throw ApiError_1.ApiError.unauthorized(messages_1.Messages.Auth.INVALID_CREDENTIALS);
    }
    const valid = await bcryptjs_1.default.compare(input.password, user.password);
    if (!valid) {
        throw ApiError_1.ApiError.unauthorized(messages_1.Messages.Auth.INVALID_CREDENTIALS);
    }
    if (!user.isActive) {
        throw ApiError_1.ApiError.unauthorized(messages_1.Messages.Auth.ACCOUNT_DEACTIVATED);
    }
    const token = generateToken(user);
    const userObj = user.toObject();
    delete userObj.password;
    return { user: userObj, token };
}
function generateToken(user) {
    const payload = {
        userId: String(user._id),
        email: user.email,
        role: user.role,
    };
    return jsonwebtoken_1.default.sign(payload, config_1.config.jwt.secret, { expiresIn: config_1.config.jwt.expiresIn });
}
async function comparePassword(userId, plainPassword) {
    const user = await models_1.User.findById(userId).select('+password');
    if (!user)
        return false;
    return bcryptjs_1.default.compare(plainPassword, user.password);
}
async function updatePassword(userId, newPassword) {
    const hashed = await bcryptjs_1.default.hash(newPassword, SALT_ROUNDS);
    await models_1.User.findByIdAndUpdate(userId, { password: hashed });
}
//# sourceMappingURL=auth.service.js.map