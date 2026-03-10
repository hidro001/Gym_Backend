"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
exports.authorize = authorize;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const ApiError_1 = require("../utils/ApiError");
const messages_1 = require("../constants/messages");
const models_1 = require("../models");
async function authenticate(req, _res, next) {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
        if (!token) {
            return next(ApiError_1.ApiError.unauthorized(messages_1.Messages.Auth.TOKEN_REQUIRED));
        }
        const decoded = jsonwebtoken_1.default.verify(token, config_1.config.jwt.secret);
        const user = await models_1.User.findById(decoded.userId);
        if (!user) {
            return next(ApiError_1.ApiError.unauthorized(messages_1.Messages.Auth.INVALID_CREDENTIALS));
        }
        if (!user.isActive) {
            return next(ApiError_1.ApiError.unauthorized(messages_1.Messages.Auth.ACCOUNT_DEACTIVATED));
        }
        req.user = user;
        next();
    }
    catch {
        next(ApiError_1.ApiError.unauthorized(messages_1.Messages.Auth.TOKEN_INVALID));
    }
}
function authorize(...roles) {
    return (req, _res, next) => {
        if (!req.user) {
            return next(ApiError_1.ApiError.unauthorized());
        }
        if (!roles.includes(req.user.role)) {
            return next(ApiError_1.ApiError.forbidden('Insufficient permissions'));
        }
        next();
    };
}
//# sourceMappingURL=auth.js.map