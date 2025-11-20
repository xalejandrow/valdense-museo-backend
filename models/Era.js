const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Era = sequelize.define('Era', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: true
        }
    },
    start_year: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1800,
            isInt: true
        }
    },
    end_year: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1800,
            isInt: true,
            isGreaterThanStart(value) {
                if (value < this.start_year) {
                    throw new Error('El año de fin debe ser mayor o igual al año de inicio');
                }
            }
        }
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'eras',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = Era;
