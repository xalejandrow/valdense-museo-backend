const { body, param, validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }
    next();
};

// Vehicle validation rules
const vehicleValidation = [
    body('name').trim().notEmpty().withMessage('El nombre es requerido'),
    body('year').isInt({ min: 1800, max: new Date().getFullYear() })
        .withMessage('El año debe ser válido'),
    body('category_id').isInt().withMessage('La categoría es requerida'),
    body('era_id').isInt().withMessage('La era es requerida'),
    body('status').optional().isIn(['original', 'restored', 'in_restoration', 'operational'])
        .withMessage('Estado inválido'),
    validate
];

// Category validation rules
const categoryValidation = [
    body('name').trim().notEmpty().withMessage('El nombre es requerido'),
    body('description').optional().trim(),
    validate
];

// Era validation rules
const eraValidation = [
    body('name').trim().notEmpty().withMessage('El nombre es requerido'),
    body('start_year').isInt({ min: 1800 }).withMessage('Año de inicio inválido'),
    body('end_year').isInt({ min: 1800 }).withMessage('Año de fin inválido'),
    body('description').optional().trim(),
    validate
];

// ID parameter validation
const idValidation = [
    param('id').isInt().withMessage('ID inválido'),
    validate
];

module.exports = {
    validate,
    vehicleValidation,
    categoryValidation,
    eraValidation,
    idValidation
};
