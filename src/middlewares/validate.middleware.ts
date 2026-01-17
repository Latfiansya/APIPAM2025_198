import { Request, Response, NextFunction } from 'express';
import { validationResult, ValidationChain } from 'express-validator';
import { validationErrorResponse } from '../utils/response';

/**
 * Validation Middleware
 * Runs express-validator validations and returns errors if any
 */
export function validate(validations: ValidationChain[]) {
    return async (req: Request, res: Response, next: NextFunction) => {
        // Run all validations
        await Promise.all(validations.map((validation) => validation.run(req)));

        // Check for errors
        const errors = validationResult(req);
        if (errors.isEmpty()) {
            return next();
        }

        // Format errors as object
        const formattedErrors: Record<string, string> = {};
        errors.array().forEach((error) => {
            if (error.type === 'field') {
                formattedErrors[error.path] = error.msg;
            }
        });

        return validationErrorResponse(res, formattedErrors);
    };
}
