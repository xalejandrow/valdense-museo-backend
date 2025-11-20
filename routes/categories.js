const express = require('express');
const router = express.Router();
const { Category, Vehicle } = require('../models');
const { categoryValidation, idValidation } = require('../middleware/validation');

// GET all categories
router.get('/', async (req, res) => {
    try {
        const categories = await Category.findAll({
            attributes: {
                include: [
                    [
                        Vehicle.sequelize.fn('COUNT', Vehicle.sequelize.col('vehicles.id')),
                        'vehicle_count'
                    ]
                ]
            },
            include: [{
                model: Vehicle,
                as: 'vehicles',
                attributes: [],
                required: false
            }],
            group: ['Category.id'],
            order: [['name', 'ASC']]
        });

        res.json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener categorías',
            error: error.message
        });
    }
});

// GET single category
router.get('/:id', idValidation, async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findByPk(id, {
            attributes: {
                include: [
                    [
                        Vehicle.sequelize.fn('COUNT', Vehicle.sequelize.col('vehicles.id')),
                        'vehicle_count'
                    ]
                ]
            },
            include: [{
                model: Vehicle,
                as: 'vehicles',
                attributes: [],
                required: false
            }],
            group: ['Category.id']
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Categoría no encontrada'
            });
        }

        res.json({
            success: true,
            data: category
        });
    } catch (error) {
        console.error('Error fetching category:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener categoría',
            error: error.message
        });
    }
});

// POST create category
router.post('/', categoryValidation, async (req, res) => {
    try {
        const { name, description } = req.body;

        const category = await Category.create({ name, description });

        res.status(201).json({
            success: true,
            message: 'Categoría creada exitosamente',
            data: { id: category.id }
        });
    } catch (error) {
        console.error('Error creating category:', error);

        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                success: false,
                message: 'Ya existe una categoría con ese nombre'
            });
        }

        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Error de validación',
                errors: error.errors.map(e => ({ field: e.path, message: e.message }))
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al crear categoría',
            error: error.message
        });
    }
});

// PUT update category
router.put('/:id', [...idValidation, ...categoryValidation], async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        const category = await Category.findByPk(id);
        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Categoría no encontrada'
            });
        }

        await category.update({ name, description });

        res.json({
            success: true,
            message: 'Categoría actualizada exitosamente'
        });
    } catch (error) {
        console.error('Error updating category:', error);

        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                success: false,
                message: 'Ya existe una categoría con ese nombre'
            });
        }

        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Error de validación',
                errors: error.errors.map(e => ({ field: e.path, message: e.message }))
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al actualizar categoría',
            error: error.message
        });
    }
});

// DELETE category
router.delete('/:id', idValidation, async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findByPk(id);
        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Categoría no encontrada'
            });
        }

        // Check if category has vehicles
        const vehicleCount = await Vehicle.count({ where: { category_id: id } });
        if (vehicleCount > 0) {
            return res.status(409).json({
                success: false,
                message: `No se puede eliminar la categoría porque tiene ${vehicleCount} vehículo(s) asociado(s)`
            });
        }

        await category.destroy();

        res.json({
            success: true,
            message: 'Categoría eliminada exitosamente'
        });
    } catch (error) {
        console.error('Error deleting category:', error);
        res.status(500).json({
            success: false,
            message: 'Error al eliminar categoría',
            error: error.message
        });
    }
});

module.exports = router;
