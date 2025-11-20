const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Vehicle = sequelize.define('Vehicle', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(200),
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    model: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    manufacturer: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1800,
            max: new Date().getFullYear(),
            isInt: true
        }
    },
    category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'categories',
            key: 'id'
        }
    },
    era_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'eras',
            key: 'id'
        }
    },
    engine_type: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    horsepower: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    weight_kg: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('original', 'restored', 'in_restoration', 'operational'),
        defaultValue: 'original',
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    historical_notes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'vehicles',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['category_id'] },
        { fields: ['era_id'] },
        { fields: ['year'] }
    ]
});

module.exports = Vehicle;
