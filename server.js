const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Import models and sync database
const { syncDatabase } = require('./models');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
app.use('/uploads', express.static(uploadDir));

// Import routes
const vehiclesRouter = require('./routes/vehicles');
const categoriesRouter = require('./routes/categories');
const erasRouter = require('./routes/eras');
const imagesRouter = require('./routes/images');

// API routes
app.use('/api/vehicles', vehiclesRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/eras', erasRouter);
app.use('/api/images', imagesRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Heritage Harvest API is running',
        orm: 'Sequelize',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Heritage Harvest API',
        version: '1.0.0',
        orm: 'Sequelize',
        endpoints: {
            vehicles: '/api/vehicles',
            categories: '/api/categories',
            eras: '/api/eras',
            images: '/api/images',
            health: '/api/health'
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint no encontrado'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);

    // Multer errors
    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
            success: false,
            message: 'El archivo es demasiado grande. Máximo 5MB'
        });
    }

    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({
            success: false,
            message: 'Campo de archivo inesperado'
        });
    }

    res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Sync database and start server
const startServer = async () => {
    try {
        // Sync database (alter: true will update tables without dropping data)
        await syncDatabase(false);

        app.listen(PORT, () => {
            console.log('╔════════════════════════════════════════════╗');
            console.log('║   Heritage Harvest API Server             ║');
            console.log('╠════════════════════════════════════════════╣');
            console.log(`║   🚀 Server running on port ${PORT}          ║`);
            console.log(`║   🌍 Environment: ${process.env.NODE_ENV || 'development'}              ║`);
            console.log(`║   📁 Upload directory: ${uploadDir}             ║`);
            console.log('║   🔧 ORM: Sequelize                        ║');
            console.log('╠════════════════════════════════════════════╣');
            console.log('║   API Endpoints:                           ║');
            console.log(`║   • http://localhost:${PORT}/api/vehicles       ║`);
            console.log(`║   • http://localhost:${PORT}/api/categories     ║`);
            console.log(`║   • http://localhost:${PORT}/api/eras           ║`);
            console.log(`║   • http://localhost:${PORT}/api/images         ║`);
            console.log('╚════════════════════════════════════════════╝');
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app;
