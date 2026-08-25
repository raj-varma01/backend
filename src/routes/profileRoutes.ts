import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/profileController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { profileUpdateSchema } from '../validators/schemas';

const router = Router();

router.get('/', getProfile);
router.put('/', requireAuth, validate(profileUpdateSchema), updateProfile);

export default router;
