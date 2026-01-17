import { Request, Response, NextFunction } from 'express';
import { adminStatsService } from '../../services/admin/stats.service';
import { successResponse } from '../../utils/response';

/**
 * Admin Stats Controller - Dashboard statistics
 */
export const statsController = {
    /**
     * GET /api/admin/stats
     */
    async getStats(req: Request, res: Response, next: NextFunction) {
        try {
            const stats = await adminStatsService.getStats();
            return successResponse(res, 'Stats retrieved', stats);
        } catch (error) {
            next(error);
        }
    },

    /**
     * GET /api/admin/activities
     */
    async getActivities(req: Request, res: Response, next: NextFunction) {
        try {
            const activities = await adminStatsService.getRecentActivities();
            return successResponse(res, 'Activities retrieved', activities);
        } catch (error) {
            next(error);
        }
    },
};
