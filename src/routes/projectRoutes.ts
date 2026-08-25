import { Router } from 'express';
import {
  listProjects,
  getProjectBySlug,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { projectSchema, projectUpdateSchema, mongoIdParamSchema } from '../validators/schemas';

const router = Router();

// Public
router.get('/', listProjects);
router.get('/slug/:slug', getProjectBySlug);

// Admin (id-based, so it never collides with the public slug route)
router.get('/id/:id', requireAuth, validate(mongoIdParamSchema, 'params'), getProjectById);
router.post('/', requireAuth, validate(projectSchema), createProject);
router.put(
  '/:id',
  requireAuth,
  validate(mongoIdParamSchema, 'params'),
  validate(projectUpdateSchema),
  updateProject
);
router.delete('/:id', requireAuth, validate(mongoIdParamSchema, 'params'), deleteProject);

export default router;
