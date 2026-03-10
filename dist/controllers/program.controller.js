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
exports.deleteProgram = exports.updateProgram = exports.createProgram = exports.getProgramById = exports.getPrograms = void 0;
const programService = __importStar(require("../services/program.service"));
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiError_1 = require("../utils/ApiError");
exports.getPrograms = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const activeOnly = req.query.active !== 'false';
    const programs = await programService.getPrograms(activeOnly);
    res.json({ success: true, programs });
});
exports.getProgramById = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const program = await programService.getProgramById(req.params.id);
    if (!program)
        throw ApiError_1.ApiError.notFound('Program not found');
    res.json({ success: true, program });
});
exports.createProgram = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const program = await programService.createProgram(req.body);
    res.status(201).json({ success: true, program });
});
exports.updateProgram = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const program = await programService.updateProgram(req.params.id, req.body);
    res.json({ success: true, program });
});
exports.deleteProgram = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    await programService.deleteProgram(req.params.id);
    res.status(204).send();
});
//# sourceMappingURL=program.controller.js.map