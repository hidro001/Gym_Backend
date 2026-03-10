import { Router } from 'express';
import * as workoutScheduleController from '../controllers/workoutSchedule.controller';
import { authenticate, authorize } from '../middlewares/auth';

const router = Router();

router.get('/', workoutScheduleController.getSchedules);

router.use(authenticate);
router.use(authorize('admin', 'trainer'));

router.post('/', workoutScheduleController.createSchedule);
router.patch('/:id', workoutScheduleController.updateSchedule);

export default router;
