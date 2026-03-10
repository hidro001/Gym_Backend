import { Router } from 'express';
import * as membershipController from '../controllers/membership.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import {
  createMembershipSchema,
  updateMembershipSchema,
  purchaseMembershipSchema,
} from '../validators';

const router = Router();

router.get('/', membershipController.getMemberships);

router.get('/my', authenticate, membershipController.getMyMembership);

router.post(
  '/purchase',
  authenticate,
  authorize('member', 'admin'),
  validate(purchaseMembershipSchema),
  membershipController.purchaseMembership
);

router.use(authenticate);
router.use(authorize('admin'));

router.get('/:id', membershipController.getMembershipById);
router.post('/', validate(createMembershipSchema), membershipController.createMembership);
router.patch('/:id', validate(updateMembershipSchema), membershipController.updateMembership);

export default router;
