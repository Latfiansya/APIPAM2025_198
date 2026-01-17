import { Router } from 'express';
import { body } from 'express-validator';
import { userController } from '../../controllers/admin/user.controller';
import { validate } from '../../middlewares/validate.middleware';
// import { authMiddleware } from '../../middlewares/auth.middleware';
// import { adminMiddleware } from '../../middlewares/admin.middleware';

const router = Router();

// TEMPORARILY DISABLED FOR TESTING - Uncomment when auth is implemented in Android
// router.use(authMiddleware, adminMiddleware);


/**
 * Create User Validation Rules
 */
const createValidation = [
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
    body('role')
        .notEmpty()
        .withMessage('Role wajib diisi')
        .isIn(['Admin', 'User'])
        .withMessage('Role harus Admin atau User'),
];

/**
 * Update User Validation Rules
 */
const updateValidation = [
    body('name')
        .optional()
        .isLength({ min: 2, max: 100 })
        .withMessage('Nama harus 2-100 karakter'),
    body('email')
        .optional()
        .isEmail()
        .withMessage('Email tidak valid'),
    body('password')
        .optional()
        .isLength({ min: 6 })
        .withMessage('Password minimal 6 karakter'),
    body('role')
        .optional()
        .isIn(['Admin', 'User'])
        .withMessage('Role harus Admin atau User'),
];

// Routes
router.get('/', userController.getAll);
router.get('/:id', userController.getById);
router.post('/', validate(createValidation), userController.create);
router.put('/:id', validate(updateValidation), userController.update);
router.delete('/:id', userController.delete);

export default router;
