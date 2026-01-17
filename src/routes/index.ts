import { Router } from 'express';
import authRoutes from './auth.routes';
import adminRoutes from './admin';
import learningRoutes from './learning.routes';
import communityRoutes from './community.routes';

const router = Router();

// API Health Check
router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Takreeb API is running',
        timestamp: new Date().toISOString(),
    });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/learning', learningRoutes);
router.use('/community', communityRoutes);

export default router;
