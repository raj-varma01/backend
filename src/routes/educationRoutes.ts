import { Router } from 'express';
import {
  listEducation,
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation,
} from '../controllers/educationController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { educationSchema, educationUpdateSchema, mongoIdParamSchema } from '../validators/schemas';

const router = Router();

router.get('/', listEducation);
router.get('/:id', validate(mongoIdParamSchema, 'params'), getEducation);
router.post('/', requireAuth, validate(educationSchema), createEducation);
router.put(
  '/:id',
  requireAuth,
  validate(mongoIdParamSchema, 'params'),
  validate(educationUpdateSchema),
  updateEducation
);
router.delete('/:id', requireAuth, validate(mongoIdParamSchema, 'params'), deleteEducation);

export default router;
