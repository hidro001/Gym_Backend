"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrograms = getPrograms;
exports.getProgramById = getProgramById;
exports.createProgram = createProgram;
exports.updateProgram = updateProgram;
exports.deleteProgram = deleteProgram;
const models_1 = require("../models");
const assertFound_1 = require("../utils/assertFound");
const messages_1 = require("../constants/messages");
async function getPrograms(activeOnly = true) {
    const query = activeOnly ? { isActive: true } : {};
    const list = await models_1.Program.find(query).sort({ name: 1 }).lean();
    return list;
}
async function getProgramById(id) {
    const program = await models_1.Program.findById(id).lean();
    return program;
}
async function createProgram(data) {
    const program = await models_1.Program.create(data);
    return program.toObject();
}
async function updateProgram(id, updates) {
    const program = await models_1.Program.findByIdAndUpdate(id, { $set: updates }, { new: true }).lean();
    (0, assertFound_1.assertFound)(program, messages_1.Messages.NotFound.PROGRAM);
    return program;
}
async function deleteProgram(id) {
    const result = await models_1.Program.findByIdAndDelete(id);
    (0, assertFound_1.assertFound)(result, messages_1.Messages.NotFound.PROGRAM);
}
//# sourceMappingURL=program.service.js.map