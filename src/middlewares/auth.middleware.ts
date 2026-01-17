import { Request, Response, NextFunction } from 'express';
import { verifyToken, JwtPayload } from '../utils/jwt';
import { unauthorizedResponse } from '../utils/response';

// Extend Express Request to include user
declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}

/**
 * Authentication Middleware
 * Verifies JWT token from Authorization header
 */
export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            unauthorizedResponse(res, 'No authorization token provided');
            return;
        }

        // Extract token from "Bearer <token>"
        const parts = authHeader.split(' ');
        if (parts.length !== 2 || parts[0] !== 'Bearer') {
            unauthorizedResponse(res, 'Invalid authorization format. Use: Bearer <token>');
            return;
        }

        const token = parts[1];
        const payload = verifyToken(token);

        if (!payload) {
            unauthorizedResponse(res, 'Invalid or expired token');
            return;
        }

        // Attach user payload to request
        req.user = payload;
        next();
    } catch (error) {
        unauthorizedResponse(res, 'Authentication failed');
    }
}
