import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { updateProfileSchema, trainerProfileSchema } from '../validators';

const router = Router();

router.use(authenticate);

router.get('/', authorize('admin'), userController.getUsers);
router.get('/profile/me', authorize('trainer'), userController.getMyTrainerProfile);
router.patch('/profile/me', authorize('trainer'), validate(trainerProfileSchema), userController.updateMyTrainerProfile);
router.patch('/profile', validate(updateProfileSchema), userController.updateProfile);
router.get('/:id', authorize('admin'), userController.getUserById);
router.patch('/:id', authorize('admin'), userController.updateUser);
router.get('/:userId/trainer-profile', userController.getTrainerProfile);

export default router;
