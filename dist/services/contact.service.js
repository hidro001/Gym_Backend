"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createContact = createContact;
exports.getContacts = getContacts;
exports.markContactAsRead = markContactAsRead;
const models_1 = require("../models");
async function createContact(data) {
    const contact = await models_1.Contact.create(data);
    return contact.toObject();
}
async function getContacts(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
        models_1.Contact.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
        models_1.Contact.countDocuments(),
    ]);
    return {
        data: data,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
}
async function markContactAsRead(id) {
    const contact = await models_1.Contact.findByIdAndUpdate(id, { isRead: true }, { new: true }).lean();
    return contact;
}
//# sourceMappingURL=contact.service.js.map