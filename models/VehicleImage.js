const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const VehicleImage = sequelize.define('VehicleImage', {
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
    image_path: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    is_primary: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    caption: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'vehicle_images',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
        { fields: ['vehicle_id'] }
    ]
});

module.exports = VehicleImage;
