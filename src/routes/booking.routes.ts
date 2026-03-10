import { Router } from 'express';
import * as bookingController from '../controllers/booking.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import {
  createBookingSchema,
  updateBookingSchema,
  getBookingsQuerySchema,
} from '../validators';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  authorize('member', 'admin'),
  validate(createBookingSchema),
  bookingController.createBooking
);
router.get('/', validate(getBookingsQuerySchema), bookingController.getBookings);
router.get('/:id', bookingController.getBookingById);
router.patch(
  '/:id',
  authorize('member', 'trainer', 'admin'),
  validate(updateBookingSchema),
  bookingController.updateBooking
);

export default router;
