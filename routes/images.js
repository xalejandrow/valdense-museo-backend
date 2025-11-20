const express = require('express');
const router = express.Router();
const { Vehicle, VehicleImage } = require('../models');
const upload = require('../middleware/upload');
const { idValidation } = require('../middleware/validation');
const fs = require('fs').promises;
const path = require('path');

// POST upload image for a vehicle
router.post('/upload', upload.single('image'), async (req, res) => {
    const transaction = await VehicleImage.sequelize.transaction();

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No se proporcionó ninguna imagen'
            });
        }

        const { vehicle_id, caption, is_primary } = req.body;

        if (!vehicle_id) {
            // Delete uploaded file if no vehicle_id
            await fs.unlink(req.file.path);
            return res.status(400).json({
                success: false,
                message: 'Se requiere el ID del vehículo'
            });
        }

        // Check if vehicle exists
        const vehicle = await Vehicle.findByPk(vehicle_id, { transaction });
        if (!vehicle) {
            await fs.unlink(req.file.path);
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: 'Vehículo no encontrado'
            });
        }

        const isPrimary = is_primary === 'true' || is_primary === true;

        // If this is primary, unset other primary images
        if (isPrimary) {
            await VehicleImage.update(
                { is_primary: false },
                {
                    where: { vehicle_id },
                    transaction
                }
            );
        }

        // Create image record
        const image = await VehicleImage.create({
            vehicle_id,
            image_path: req.file.filename,
            is_primary: isPrimary,
            caption: caption || null
        }, { transaction });

        await transaction.commit();

        res.status(201).json({
            success: true,
            message: 'Imagen subida exitosamente',
            data: {
                id: image.id,
                image_path: image.image_path,
                url: `/uploads/${image.image_path}`
            }
        });
    } catch (error) {
        await transaction.rollback();

        // Delete uploaded file on error
        if (req.file) {
            await fs.unlink(req.file.path).catch(err => console.error('Error deleting file:', err));
        }

        console.error('Error uploading image:', error);
        res.status(500).json({
            success: false,
            message: 'Error al subir imagen',
            error: error.message
        });
    }
});

// PUT set image as primary
router.put('/:id/primary', idValidation, async (req, res) => {
    const transaction = await VehicleImage.sequelize.transaction();

    try {
        const { id } = req.params;

        // Get image
        const image = await VehicleImage.findByPk(id, { transaction });
        if (!image) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: 'Imagen no encontrada'
            });
        }

        // Unset all primary images for this vehicle
        await VehicleImage.update(
            { is_primary: false },
            {
                where: { vehicle_id: image.vehicle_id },
                transaction
            }
        );

        // Set this image as primary
        await image.update({ is_primary: true }, { transaction });

        await transaction.commit();

        res.json({
            success: true,
            message: 'Imagen establecida como principal'
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error setting primary image:', error);
        res.status(500).json({
            success: false,
            message: 'Error al establecer imagen principal',
            error: error.message
        });
    }
});

// DELETE image
router.delete('/:id', idValidation, async (req, res) => {
    try {
        const { id } = req.params;

        // Get image
        const image = await VehicleImage.findByPk(id);
        if (!image) {
            return res.status(404).json({
                success: false,
                message: 'Imagen no encontrada'
            });
        }

        const imagePath = image.image_path;

        // Delete from database
        await image.destroy();

        // Delete file from filesystem
        const uploadDir = process.env.UPLOAD_DIR || 'uploads';
        const filePath = path.join(uploadDir, imagePath);

        try {
            await fs.unlink(filePath);
        } catch (err) {
            console.error('Error deleting file:', err);
            // Continue even if file deletion fails
        }

        res.json({
            success: true,
            message: 'Imagen eliminada exitosamente'
        });
    } catch (error) {
        console.error('Error deleting image:', error);
        res.status(500).json({
            success: false,
            message: 'Error al eliminar imagen',
            error: error.message
        });
    }
});

// GET all images for a vehicle
router.get('/vehicle/:vehicleId', async (req, res) => {
    try {
        const { vehicleId } = req.params;

        const images = await VehicleImage.findAll({
            where: { vehicle_id: vehicleId },
            order: [['is_primary', 'DESC'], ['created_at', 'ASC']]
        });

        res.json({
            success: true,
            count: images.length,
            data: images
        });
    } catch (error) {
        console.error('Error fetching images:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener imágenes',
            error: error.message
        });
    }
});

module.exports = router;
