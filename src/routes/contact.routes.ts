import { Router } from 'express';
import * as contactController from '../controllers/contact.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { contactSchema } from '../validators';

const router = Router();

router.post('/', validate(contactSchema), contactController.submitContact);

router.use(authenticate);
router.use(authorize('admin'));

router.get('/', contactController.getContacts);
router.patch('/:id/read', contactController.markAsRead);

export default router;
