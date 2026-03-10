import { Router } from 'express';
import * as programController from '../controllers/program.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createProgramSchema, updateProgramSchema } from '../validators';

const router = Router();

router.get('/', programController.getPrograms);
router.get('/:id', programController.getProgramById);

router.use(authenticate);
router.use(authorize('admin'));

router.post('/', validate(createProgramSchema), programController.createProgram);
router.patch('/:id', validate(updateProgramSchema), programController.updateProgram);
router.delete('/:id', programController.deleteProgram);

export default router;
