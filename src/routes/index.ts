import { Router } from 'express';
import healthRoutes from './healthRoutes';
import authRoutes from './authRoutes';
import skillRoutes from './skillRoutes';
import experienceRoutes from './experienceRoutes';
import projectRoutes from './projectRoutes';
import educationRoutes from './educationRoutes';
import contributionRoutes from './contributionRoutes';
import profileRoutes from './profileRoutes';
import contactRoutes from './contactRoutes';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/skills', skillRoutes);
router.use('/experience', experienceRoutes);
router.use('/projects', projectRoutes);
router.use('/education', educationRoutes);
router.use('/contributions', contributionRoutes);
router.use('/profile', profileRoutes);
router.use('/contact', contactRoutes);

export default router;
