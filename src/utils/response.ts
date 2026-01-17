import { Response } from 'express';

/**
 * Standard API Response Interface
 */
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    errors?: Record<string, string> | string[];
}

/**
 * Success Response Helper
 */
export function successResponse<T>(
    res: Response,
    message: string,
    data?: T,
    statusCode: number = 200
): Response<ApiResponse<T>> {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
    });
}

/**
 * Error Response Helper
 */
export function errorResponse(
    res: Response,
    message: string,
    statusCode: number = 400,
    errors?: Record<string, string> | string[]
): Response<ApiResponse> {
    return res.status(statusCode).json({
        success: false,
        message,
        errors,
    });
}

/**
 * Validation Error Response
 */
export function validationErrorResponse(
    res: Response,
    errors: Record<string, string> | string[]
): Response<ApiResponse> {
    return res.status(422).json({
        success: false,
        message: 'Validation failed',
        errors,
    });
}

/**
 * Not Found Response
 */
export function notFoundResponse(
    res: Response,
    resource: string = 'Resource'
): Response<ApiResponse> {
    return res.status(404).json({
        success: false,
        message: `${resource} not found`,
    });
}

/**
 * Unauthorized Response
 */
export function unauthorizedResponse(
    res: Response,
    message: string = 'Unauthorized access'
): Response<ApiResponse> {
    return res.status(401).json({
        success: false,
        message,
    });
}

/**
 * Forbidden Response
 */
export function forbiddenResponse(
    res: Response,
    message: string = 'Access forbidden'
): Response<ApiResponse> {
    return res.status(403).json({
        success: false,
        message,
    });
}

/**
 * Server Error Response
 */
export function serverErrorResponse(
    res: Response,
    error?: Error
): Response<ApiResponse> {
    console.error('Server Error:', error);
    return res.status(500).json({
        success: false,
        message: 'Internal server error',
    });
}
