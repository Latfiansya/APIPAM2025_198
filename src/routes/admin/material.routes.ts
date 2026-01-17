import { Router } from 'express';
import { body } from 'express-validator';
import { materialController } from '../../controllers/admin/material.controller';
import { validate } from '../../middlewares/validate.middleware';
// import { authMiddleware } from '../../middlewares/auth.middleware';
// import { adminMiddleware } from '../../middlewares/admin.middleware';

const router = Router();

// TEMPORARILY DISABLED FOR TESTING - Uncomment when auth is implemented in Android
// router.use(authMiddleware, adminMiddleware);


/**
 * Create Material Validation Rules
 */
const createValidation = [
    body('title')
        .notEmpty()
        .withMessage('Judul materi wajib diisi')
        .isLength({ max: 255 })
        .withMessage('Judul maksimal 255 karakter'),
    body('category')
        .notEmpty()
        .withMessage('Kategori wajib diisi')
        .isIn(['Nahwu', 'Shorof', 'Vocabulary', 'Quranic'])
        .withMessage('Kategori harus Nahwu, Shorof, Vocabulary, atau Quranic'),
];

/**
 * Update Material Validation Rules
 */
const updateValidation = [
    body('title')
        .optional()
        .isLength({ max: 255 })
        .withMessage('Judul maksimal 255 karakter'),
    body('category')
        .optional()
        .isIn(['Nahwu', 'Shorof', 'Vocabulary', 'Quranic'])
        .withMessage('Kategori harus Nahwu, Shorof, Vocabulary, atau Quranic'),
];

// Routes
router.get('/', materialController.getAll);
router.get('/:id', materialController.getById);
router.post('/', validate(createValidation), materialController.create);
router.put('/:id', validate(updateValidation), materialController.update);
router.delete('/:id', materialController.delete);

export default router;
