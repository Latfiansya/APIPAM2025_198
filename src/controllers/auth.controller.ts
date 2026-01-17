import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import {
    successResponse,
    errorResponse,
    unauthorizedResponse,
} from '../utils/response';
import { LoginRequest, RegisterRequest } from '../types/auth.dto';

/**
 * Auth Controller - Handles authentication endpoints
 */
export const authController = {
    /**
     * POST /api/auth/login
     */
    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const data: LoginRequest = req.body;

            const result = await authService.login(data);

            if (!result) {
                return unauthorizedResponse(res, 'Email atau password salah');
            }

            return successResponse(res, 'Login berhasil', result);
        } catch (error) {
            next(error);
        }
    },

    /**
     * POST /api/auth/register
     */
    async register(req: Request, res: Response, next: NextFunction) {
        try {
            const data: RegisterRequest = req.body;

            const result = await authService.register(data);

            if (!result) {
                return errorResponse(res, 'Email sudah terdaftar', 409);
            }

            return successResponse(res, 'Registrasi berhasil', result, 201);
        } catch (error) {
            next(error);
        }
    },

    /**
     * GET /api/auth/me
     * Get current authenticated user
     */
    async me(req: Request, res: Response, next: NextFunction) {
        try {
            if (!req.user) {
                return unauthorizedResponse(res, 'Not authenticated');
            }

            const user = await authService.getUserById(req.user.userId);

            if (!user) {
                return unauthorizedResponse(res, 'User not found');
            }

            return successResponse(res, 'User data retrieved', user);
        } catch (error) {
            next(error);
        }
    },
};
