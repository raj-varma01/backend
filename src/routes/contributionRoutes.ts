import { Router } from 'express';
import {
  listContributions,
  getContribution,
  createContribution,
  updateContribution,
  deleteContribution,
} from '../controllers/contributionController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { contributionSchema, contributionUpdateSchema, mongoIdParamSchema } from '../validators/schemas';

const router = Router();

router.get('/', listContributions);
router.get('/:id', validate(mongoIdParamSchema, 'params'), getContribution);
router.post('/', requireAuth, validate(contributionSchema), createContribution);
router.put(
  '/:id',
  requireAuth,
  validate(mongoIdParamSchema, 'params'),
  validate(contributionUpdateSchema),
  updateContribution
);
router.delete('/:id', requireAuth, validate(mongoIdParamSchema, 'params'), deleteContribution);

export default router;
