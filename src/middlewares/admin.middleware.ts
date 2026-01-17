import { Request, Response, NextFunction } from 'express';
import { forbiddenResponse, unauthorizedResponse } from '../utils/response';

/**
 * Admin Role Middleware
 * Checks if authenticated user has Admin role
 * Must be used AFTER authMiddleware
 */
export function adminMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    try {
        // Check if user exists (should be set by authMiddleware)
        if (!req.user) {
            unauthorizedResponse(res, 'Authentication required');
            return;
        }

        // Check if user has Admin role
        if (req.user.role !== 'Admin') {
            forbiddenResponse(res, 'Admin access required');
            return;
        }

        next();
    } catch (error) {
        forbiddenResponse(res, 'Access denied');
    }
}
