import { Router } from 'express';
import {
  listSkillCategories,
  getSkillCategory,
  createSkillCategory,
  updateSkillCategory,
  deleteSkillCategory,
} from '../controllers/skillController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { skillCategorySchema, skillCategoryUpdateSchema, mongoIdParamSchema } from '../validators/schemas';

const router = Router();

router.get('/', listSkillCategories);
router.get('/:id', validate(mongoIdParamSchema, 'params'), getSkillCategory);
router.post('/', requireAuth, validate(skillCategorySchema), createSkillCategory);
router.put(
  '/:id',
  requireAuth,
  validate(mongoIdParamSchema, 'params'),
  validate(skillCategoryUpdateSchema),
  updateSkillCategory
);
router.delete('/:id', requireAuth, validate(mongoIdParamSchema, 'params'), deleteSkillCategory);

export default router;
