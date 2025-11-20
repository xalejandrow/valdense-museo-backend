const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const VehicleSpecification = sequelize.define('VehicleSpecification', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    vehicle_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'vehicles',
            key: 'id'
        }
    },
    spec_key: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    spec_value: {
        type: DataTypes.TEXT,
        allowNull: false
    }
}, {
    tableName: 'vehicle_specifications',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
        { fields: ['vehicle_id'] }
    ]
});

module.exports = VehicleSpecification;
