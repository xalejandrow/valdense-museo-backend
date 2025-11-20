const express = require('express');
const router = express.Router();
const { Vehicle, Category, Era, VehicleImage, VehicleSpecification } = require('../models');
const { vehicleValidation, idValidation } = require('../middleware/validation');
const { Op } = require('sequelize');

// GET all vehicles with optional filtering
router.get('/', async (req, res) => {
    try {
        const { category_id, era_id, status, search, year_from, year_to } = req.query;

        // Build where clause
        const where = {};

        if (category_id) where.category_id = category_id;
        if (era_id) where.era_id = era_id;
        if (status) where.status = status;

        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { manufacturer: { [Op.like]: `%${search}%` } },
                { model: { [Op.like]: `%${search}%` } }
            ];
        }

        if (year_from) where.year = { [Op.gte]: year_from };
        if (year_to) {
            where.year = where.year
                ? { ...where.year, [Op.lte]: year_to }
                : { [Op.lte]: year_to };
        }

        const vehicles = await Vehicle.findAll({
            where,
            include: [
                {
                    model: Category,
                    as: 'category',
                    attributes: ['id', 'name']
                },
                {
                    model: Era,
                    as: 'era',
                    attributes: ['id', 'name', 'start_year', 'end_year']
                },
                {
                    model: VehicleImage,
                    as: 'images',
                    attributes: ['id', 'image_path', 'is_primary'],
                    where: { is_primary: true },
                    required: false,
                    limit: 1
                }
            ],
            order: [['year', 'DESC'], ['name', 'ASC']]
        });

        // Format response to include primary_image and image_count
        const formattedVehicles = vehicles.map(v => {
            const vehicle = v.toJSON();
            vehicle.primary_image = vehicle.images && vehicle.images.length > 0
                ? vehicle.images[0].image_path
                : null;
            vehicle.image_count = vehicle.images ? vehicle.images.length : 0;
            return vehicle;
        });

        res.json({
            success: true,
            count: formattedVehicles.length,
            data: formattedVehicles
        });
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener vehículos',
            error: error.message
        });
    }
});

// GET single vehicle by ID with all details
router.get('/:id', idValidation, async (req, res) => {
    try {
        const { id } = req.params;

        const vehicle = await Vehicle.findByPk(id, {
            include: [
                {
                    model: Category,
                    as: 'category',
                    attributes: ['id', 'name', 'description']
                },
                {
                    model: Era,
                    as: 'era',
                    attributes: ['id', 'name', 'start_year', 'end_year', 'description']
                },
                {
                    model: VehicleImage,
                    as: 'images',
                    attributes: ['id', 'image_path', 'is_primary', 'caption', 'created_at'],
                    order: [['is_primary', 'DESC'], ['created_at', 'ASC']]
                },
                {
                    model: VehicleSpecification,
                    as: 'specifications',
                    attributes: ['id', 'spec_key', 'spec_value'],
                    order: [['spec_key', 'ASC']]
                }
            ]
        });

        if (!vehicle) {
            return res.status(404).json({
                success: false,
                message: 'Vehículo no encontrado'
            });
        }

        res.json({
            success: true,
            data: vehicle
        });
    } catch (error) {
        console.error('Error fetching vehicle:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener vehículo',
            error: error.message
        });
    }
});

// POST create new vehicle
router.post('/', vehicleValidation, async (req, res) => {
    const transaction = await Vehicle.sequelize.transaction();

    try {
        const {
            name, model, manufacturer, year, category_id, era_id,
            engine_type, horsepower, weight_kg, status,
            description, historical_notes, specifications
        } = req.body;

        // Create vehicle
        const vehicle = await Vehicle.create({
            name, model, manufacturer, year, category_id, era_id,
            engine_type, horsepower, weight_kg,
            status: status || 'original',
            description, historical_notes
        }, { transaction });

        // Create specifications if provided
        if (specifications && Array.isArray(specifications)) {
            const specs = specifications.map(spec => ({
                vehicle_id: vehicle.id,
                spec_key: spec.key,
                spec_value: spec.value
            }));

            await VehicleSpecification.bulkCreate(specs, { transaction });
        }

        await transaction.commit();

        res.status(201).json({
            success: true,
            message: 'Vehículo creado exitosamente',
            data: { id: vehicle.id }
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error creating vehicle:', error);

        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Error de validación',
                errors: error.errors.map(e => ({ field: e.path, message: e.message }))
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al crear vehículo',
            error: error.message
        });
    }
});

// PUT update vehicle
router.put('/:id', [...idValidation, ...vehicleValidation], async (req, res) => {
    const transaction = await Vehicle.sequelize.transaction();

    try {
        const { id } = req.params;
        const {
            name, model, manufacturer, year, category_id, era_id,
            engine_type, horsepower, weight_kg, status,
            description, historical_notes, specifications
        } = req.body;

        // Find vehicle
        const vehicle = await Vehicle.findByPk(id, { transaction });
        if (!vehicle) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: 'Vehículo no encontrado'
            });
        }

        // Update vehicle
        await vehicle.update({
            name, model, manufacturer, year, category_id, era_id,
            engine_type, horsepower, weight_kg, status,
            description, historical_notes
        }, { transaction });

        // Update specifications if provided
        if (specifications && Array.isArray(specifications)) {
            // Delete existing specs
            await VehicleSpecification.destroy({
                where: { vehicle_id: id },
                transaction
            });

            // Create new specs
            const specs = specifications.map(spec => ({
                vehicle_id: id,
                spec_key: spec.key,
                spec_value: spec.value
            }));

            await VehicleSpecification.bulkCreate(specs, { transaction });
        }

        await transaction.commit();

        res.json({
            success: true,
            message: 'Vehículo actualizado exitosamente'
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error updating vehicle:', error);

        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Error de validación',
                errors: error.errors.map(e => ({ field: e.path, message: e.message }))
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al actualizar vehículo',
            error: error.message
        });
    }
});

// DELETE vehicle
router.delete('/:id', idValidation, async (req, res) => {
    try {
        const { id } = req.params;

        const vehicle = await Vehicle.findByPk(id);
        if (!vehicle) {
            return res.status(404).json({
                success: false,
                message: 'Vehículo no encontrado'
            });
        }

        // Delete vehicle (cascade will delete images and specs)
        await vehicle.destroy();

        res.json({
            success: true,
            message: 'Vehículo eliminado exitosamente'
        });
    } catch (error) {
        console.error('Error deleting vehicle:', error);
        res.status(500).json({
            success: false,
            message: 'Error al eliminar vehículo',
            error: error.message
        });
    }
});

module.exports = router;
