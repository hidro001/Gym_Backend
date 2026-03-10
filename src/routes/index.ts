import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import bookingRoutes from './booking.routes';
import membershipRoutes from './membership.routes';
import programRoutes from './program.routes';
import contactRoutes from './contact.routes';
import workoutScheduleRoutes from './workoutSchedule.routes';
import analyticsRoutes from './analytics.routes';
import uploadRoutes from './upload.routes';
import trainerRoutes from './trainer.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/trainers', trainerRoutes);
router.use('/users', userRoutes);
router.use('/bookings', bookingRoutes);
router.use('/memberships', membershipRoutes);
router.use('/programs', programRoutes);
router.use('/contact', contactRoutes);
router.use('/workout-schedules', workoutScheduleRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/upload', uploadRoutes);

router.get('/health', (_req, res) => {
  res.json({ success: true, message: 'OK', timestamp: new Date().toISOString() });
});

export default router;
