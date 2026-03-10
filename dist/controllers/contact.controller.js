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
exports.markAsRead = exports.getContacts = exports.submitContact = void 0;
const contactService = __importStar(require("../services/contact.service"));
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiError_1 = require("../utils/ApiError");
const messages_1 = require("../constants/messages");
exports.submitContact = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const contact = await contactService.createContact(req.body);
    res.status(201).json({ success: true, message: 'Thank you for your message', contact: { id: contact._id } });
});
exports.getContacts = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const result = await contactService.getContacts(page, limit);
    res.json({ success: true, ...result });
});
exports.markAsRead = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const contact = await contactService.markContactAsRead(req.params.id);
    if (!contact)
        throw ApiError_1.ApiError.notFound(messages_1.Messages.NotFound.CONTACT);
    res.json({ success: true, contact });
});
//# sourceMappingURL=contact.controller.js.map