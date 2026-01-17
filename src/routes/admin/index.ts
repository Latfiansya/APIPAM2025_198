import { Router } from 'express';
import materialRoutes from './material.routes';
import userRoutes from './user.routes';
import dashboardRoutes from './dashboard.routes';

const router = Router();

// Mount admin sub-routes
router.use('/materials', materialRoutes);
router.use('/users', userRoutes);
router.use('/', dashboardRoutes);  // /stats, /activities

export default router;
