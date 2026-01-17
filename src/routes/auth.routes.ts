import { Router } from 'express';
import { body } from 'express-validator';
import { authController } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * Login Validation Rules
 */
const loginValidation = [
    body('email')
        .isEmail()
        .withMessage('Email tidak valid')
        .notEmpty()
        .withMessage('Email wajib diisi'),
    body('password')
        .notEmpty()
        .withMessage('Password wajib diisi'),
];

/**
 * Register Validation Rules
 */
const registerValidation = [
    body('name')
        .notEmpty()
        .withMessage('Nama wajib diisi')
        .isLength({ min: 2, max: 100 })
        .withMessage('Nama harus 2-100 karakter'),
    body('email')
        .isEmail()
        .withMessage('Email tidak valid')
        .notEmpty()
        .withMessage('Email wajib diisi'),
    body('password')
        .notEmpty()
        .withMessage('Password wajib diisi')
        .isLength({ min: 6 })
        .withMessage('Password minimal 6 karakter'),
];

// Routes
router.post('/login', validate(loginValidation), authController.login);
router.post('/register', validate(registerValidation), authController.register);
router.get('/me', authMiddleware, authController.me);

export default router;
