const express = require('express');
const router = express.Router();
const { Era, Vehicle } = require('../models');
const { eraValidation, idValidation } = require('../middleware/validation');

// GET all eras
router.get('/', async (req, res) => {
    try {
        const eras = await Era.findAll({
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
            group: ['Era.id'],
            order: [['start_year', 'ASC']]
        });

        res.json({
            success: true,
            count: eras.length,
            data: eras
        });
    } catch (error) {
        console.error('Error fetching eras:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener eras',
            error: error.message
        });
    }
});

// GET single era
router.get('/:id', idValidation, async (req, res) => {
    try {
        const { id } = req.params;

        const era = await Era.findByPk(id, {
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
            group: ['Era.id']
        });

        if (!era) {
            return res.status(404).json({
                success: false,
                message: 'Era no encontrada'
            });
        }

        res.json({
            success: true,
            data: era
        });
    } catch (error) {
        console.error('Error fetching era:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener era',
            error: error.message
        });
    }
});

// POST create era
router.post('/', eraValidation, async (req, res) => {
    try {
        const { name, start_year, end_year, description } = req.body;

        const era = await Era.create({ name, start_year, end_year, description });

        res.status(201).json({
            success: true,
            message: 'Era creada exitosamente',
            data: { id: era.id }
        });
    } catch (error) {
        console.error('Error creating era:', error);

        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                success: false,
                message: 'Ya existe una era con ese nombre'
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
            message: 'Error al crear era',
            error: error.message
        });
    }
});

// PUT update era
router.put('/:id', [...idValidation, ...eraValidation], async (req, res) => {
    try {
        const { id } = req.params;
        const { name, start_year, end_year, description } = req.body;

        const era = await Era.findByPk(id);
        if (!era) {
            return res.status(404).json({
                success: false,
                message: 'Era no encontrada'
            });
        }

        await era.update({ name, start_year, end_year, description });

        res.json({
            success: true,
            message: 'Era actualizada exitosamente'
        });
    } catch (error) {
        console.error('Error updating era:', error);

        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                success: false,
                message: 'Ya existe una era con ese nombre'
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
            message: 'Error al actualizar era',
            error: error.message
        });
    }
});

// DELETE era
router.delete('/:id', idValidation, async (req, res) => {
    try {
        const { id } = req.params;

        const era = await Era.findByPk(id);
        if (!era) {
            return res.status(404).json({
                success: false,
                message: 'Era no encontrada'
            });
        }

        // Check if era has vehicles
        const vehicleCount = await Vehicle.count({ where: { era_id: id } });
        if (vehicleCount > 0) {
            return res.status(409).json({
                success: false,
                message: `No se puede eliminar la era porque tiene ${vehicleCount} vehículo(s) asociado(s)`
            });
        }

        await era.destroy();

        res.json({
            success: true,
            message: 'Era eliminada exitosamente'
        });
    } catch (error) {
        console.error('Error deleting era:', error);
        res.status(500).json({
            success: false,
            message: 'Error al eliminar era',
            error: error.message
        });
    }
});

module.exports = router;
