import { Request, Response, NextFunction } from 'express';
import { serverErrorResponse } from '../utils/response';

/**
 * Global Error Handler Middleware
 * Catches all unhandled errors and returns a standardized response
 */
export function errorMiddleware(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);

    serverErrorResponse(res, error);
}

/**
 * Not Found Handler
 * Handles 404 for undefined routes
 */
export function notFoundMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.path} not found`,
    });
}
