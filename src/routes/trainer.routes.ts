import { Router } from 'express';
import * as trainerController from '../controllers/trainer.controller';

const router = Router();

router.get('/', trainerController.getTrainers);

export default router;
