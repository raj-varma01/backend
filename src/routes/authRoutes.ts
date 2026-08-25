import { Router } from 'express';
import { login, logout, me } from '../controllers/authController';
import { validate } from '../middleware/validate';
import { loginSchema } from '../validators/schemas';
import { requireAuth } from '../middleware/auth';
import { loginLimiter } from '../middleware/rateLimiters';

const router = Router();

router.post('/login', loginLimiter, validate(loginSchema), login);
router.post('/logout', logout);
router.get('/me', requireAuth, me);

export default router;
