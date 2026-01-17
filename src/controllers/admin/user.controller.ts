import { Request, Response, NextFunction } from 'express';
import { userService } from '../../services/admin/user.service';
import {
    successResponse,
    notFoundResponse,
    errorResponse,
} from '../../utils/response';
import { CreateUserRequest, UpdateUserRequest } from '../../types/user.dto';

/**
 * User Controller - Admin CRUD endpoints
 */
export const userController = {
    /**
     * GET /api/admin/users
     */
    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const { search, role } = req.query;

            const result = await userService.findAll({
                search: search as string,
                role: role as string,
            });

            return successResponse(res, 'Users retrieved', result);
        } catch (error) {
            next(error);
        }
    },

    /**
     * GET /api/admin/users/:id
     */
    async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const user = await userService.findById(Number(id));

            if (!user) {
                return notFoundResponse(res, 'User');
            }

            return successResponse(res, 'User retrieved', user);
        } catch (error) {
            next(error);
        }
    },

    /**
     * POST /api/admin/users
     */
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const data: CreateUserRequest = req.body;
            const user = await userService.create(data);

            if (!user) {
                return errorResponse(res, 'Email sudah terdaftar', 409);
            }

            return successResponse(res, 'User created successfully', user, 201);
        } catch (error) {
            next(error);
        }
    },

    /**
     * PUT /api/admin/users/:id
     */
    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const data: UpdateUserRequest = req.body;

            const user = await userService.update(Number(id), data);

            if (!user) {
                return notFoundResponse(res, 'User');
            }

            return successResponse(res, 'User updated successfully', user);
        } catch (error: any) {
            if (error.message === 'EMAIL_EXISTS') {
                return errorResponse(res, 'Email sudah terdaftar oleh user lain', 409);
            }
            next(error);
        }
    },

    /**
     * DELETE /api/admin/users/:id
     */
    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;

            // Prevent deleting self
            if (req.user && req.user.userId === Number(id)) {
                return errorResponse(res, 'Tidak dapat menghapus akun sendiri', 400);
            }

            const deleted = await userService.delete(Number(id));

            if (!deleted) {
                return notFoundResponse(res, 'User');
            }

            return successResponse(res, 'User deleted successfully');
        } catch (error) {
            next(error);
        }
    },
};
