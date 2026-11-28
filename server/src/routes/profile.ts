import { Router } from 'express';
import * as profileController from '../controllers/profileController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { updateProfileSchema, changePasswordSchema } from '../validators/schemas';

const router = Router();

router.use(authenticate);

router.get('/', profileController.getProfile);
router.patch('/', validate(updateProfileSchema), profileController.updateProfile);
router.put('/', validate(updateProfileSchema), profileController.updateProfile);
router.patch('/password', validate(changePasswordSchema), profileController.changePassword);

export default router;
