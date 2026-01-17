import { Router } from 'express';
import { statsController } from '../../controllers/admin/stats.controller';
// import { authMiddleware } from '../../middlewares/auth.middleware';
// import { adminMiddleware } from '../../middlewares/admin.middleware';

const router = Router();

// TEMPORARILY DISABLED FOR TESTING - Uncomment when auth is implemented in Android
// router.use(authMiddleware, adminMiddleware);

// Routes
router.get('/stats', statsController.getStats);
router.get('/activities', statsController.getActivities);

export default router;
