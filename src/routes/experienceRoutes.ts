import { Router } from 'express';
import {
  listExperience,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from '../controllers/experienceController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { experienceSchema, experienceUpdateSchema, mongoIdParamSchema } from '../validators/schemas';

const router = Router();

router.get('/', listExperience);
router.get('/:id', validate(mongoIdParamSchema, 'params'), getExperience);
router.post('/', requireAuth, validate(experienceSchema), createExperience);
router.put(
  '/:id',
  requireAuth,
  validate(mongoIdParamSchema, 'params'),
  validate(experienceUpdateSchema),
  updateExperience
);
router.delete('/:id', requireAuth, validate(mongoIdParamSchema, 'params'), deleteExperience);

export default router;
