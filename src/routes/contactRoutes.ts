import { Router } from 'express';
import { submitContactMessage, listContactMessages, deleteContactMessage } from '../controllers/contactController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { contactMessageSchema, mongoIdParamSchema } from '../validators/schemas';
import { contactLimiter } from '../middleware/rateLimiters';

const router = Router();

router.post('/', contactLimiter, validate(contactMessageSchema), submitContactMessage);
router.get('/', requireAuth, listContactMessages);
router.delete('/:id', requireAuth, validate(mongoIdParamSchema, 'params'), deleteContactMessage);

export default router;
