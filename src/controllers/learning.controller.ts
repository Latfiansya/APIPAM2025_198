import { Request, Response, NextFunction } from 'express';
import { learningService } from '../services/learning.service';
import { successResponse, notFoundResponse } from '../utils/response';

/**
 * Learning Controller - User-facing material endpoints
 */
export const learningController = {
    /**
     * GET /api/learning/materials
     * Get all materials for user dashboard
     */
    async getMaterials(req: Request, res: Response, next: NextFunction) {
        try {
            const { category } = req.query;

            const result = await learningService.getMaterials({
                category: category as string,
            });

            return successResponse(res, 'Materials retrieved', result);
        } catch (error) {
            next(error);
        }
    },

    /**
     * GET /api/learning/materials/:id
     * Get single material detail
     */
    async getMaterialById(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const material = await learningService.getMaterialById(Number(id));

            if (!material) {
                return notFoundResponse(res, 'Material');
            }

            return successResponse(res, 'Material retrieved', material);
        } catch (error) {
            next(error);
        }
    },
};
