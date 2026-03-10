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
const express_1 = require("express");
const membershipController = __importStar(require("../controllers/membership.controller"));
const auth_1 = require("../middlewares/auth");
const validate_1 = require("../middlewares/validate");
const validators_1 = require("../validators");
const router = (0, express_1.Router)();
router.get('/', membershipController.getMemberships);
router.get('/my', auth_1.authenticate, membershipController.getMyMembership);
router.post('/purchase', auth_1.authenticate, (0, auth_1.authorize)('member', 'admin'), (0, validate_1.validate)(validators_1.purchaseMembershipSchema), membershipController.purchaseMembership);
router.use(auth_1.authenticate);
router.use((0, auth_1.authorize)('admin'));
router.get('/:id', membershipController.getMembershipById);
router.post('/', (0, validate_1.validate)(validators_1.createMembershipSchema), membershipController.createMembership);
router.patch('/:id', (0, validate_1.validate)(validators_1.updateMembershipSchema), membershipController.updateMembership);
exports.default = router;
//# sourceMappingURL=membership.routes.js.map