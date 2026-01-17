import { Request, Response, NextFunction } from 'express';
import { materialService } from '../../services/admin/material.service';
import {
    successResponse,
    notFoundResponse,
    errorResponse,
} from '../../utils/response';
import { CreateMaterialRequest, UpdateMaterialRequest } from '../../types/material.dto';

/**
 * Material Controller - Admin CRUD endpoints
 */
export const materialController = {
    /**
     * GET /api/admin/materials
     */
    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const { search, category } = req.query;

            const result = await materialService.findAll({
                search: search as string,
                category: category as string,
            });

            return successResponse(res, 'Materials retrieved', result);
        } catch (error) {
            next(error);
        }
    },

    /**
     * GET /api/admin/materials/:id
     */
    async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const material = await materialService.findById(Number(id));

            if (!material) {
                return notFoundResponse(res, 'Material');
            }

            return successResponse(res, 'Material retrieved', material);
        } catch (error) {
            next(error);
        }
    },

    /**
     * POST /api/admin/materials
     */
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const data: CreateMaterialRequest = req.body;
            const material = await materialService.create(data);

            return successResponse(res, 'Material created successfully', material, 201);
        } catch (error) {
            next(error);
        }
    },

    /**
     * PUT /api/admin/materials/:id
     */
    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const data: UpdateMaterialRequest = req.body;

            const material = await materialService.update(Number(id), data);

            if (!material) {
                return notFoundResponse(res, 'Material');
            }

            return successResponse(res, 'Material updated successfully', material);
        } catch (error) {
            next(error);
        }
    },

    /**
     * DELETE /api/admin/materials/:id
     */
    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const deleted = await materialService.delete(Number(id));

            if (!deleted) {
                return notFoundResponse(res, 'Material');
            }

            return successResponse(res, 'Material deleted successfully');
        } catch (error) {
            next(error);
        }
    },
};
