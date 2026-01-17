import { Router } from 'express';
import { learningController } from '../controllers/learning.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// All routes require authentication
router.use(authMiddleware);

// Routes
router.get('/materials', learningController.getMaterials);
router.get('/materials/:id', learningController.getMaterialById);

export default router;
