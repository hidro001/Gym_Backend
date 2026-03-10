import { Router } from 'express';
import * as uploadController from '../controllers/upload.controller';
import { authenticate } from '../middlewares/auth';
import { uploadSingle } from '../middlewares/upload';

const router = Router();

router.use(authenticate);
router.post('/', uploadSingle, uploadController.uploadImage);

export default router;
