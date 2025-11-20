const sequelize = require('../config/database');
const Category = require('./Category');
const Era = require('./Era');
const Vehicle = require('./Vehicle');
const VehicleImage = require('./VehicleImage');
const VehicleSpecification = require('./VehicleSpecification');

// Define associations

// Category - Vehicle (One-to-Many)
Category.hasMany(Vehicle, {
    foreignKey: 'category_id',
    as: 'vehicles',
    onDelete: 'RESTRICT'
});
Vehicle.belongsTo(Category, {
    foreignKey: 'category_id',
    as: 'category'
});

// Era - Vehicle (One-to-Many)
Era.hasMany(Vehicle, {
    foreignKey: 'era_id',
    as: 'vehicles',
    onDelete: 'RESTRICT'
});
Vehicle.belongsTo(Era, {
    foreignKey: 'era_id',
    as: 'era'
});

// Vehicle - VehicleImage (One-to-Many)
Vehicle.hasMany(VehicleImage, {
    foreignKey: 'vehicle_id',
    as: 'images',
    onDelete: 'CASCADE'
});
VehicleImage.belongsTo(Vehicle, {
    foreignKey: 'vehicle_id',
    as: 'vehicle'
});

// Vehicle - VehicleSpecification (One-to-Many)
Vehicle.hasMany(VehicleSpecification, {
    foreignKey: 'vehicle_id',
    as: 'specifications',
    onDelete: 'CASCADE'
});
VehicleSpecification.belongsTo(Vehicle, {
    foreignKey: 'vehicle_id',
    as: 'vehicle'
});

// Sync database (create tables if they don't exist)
const syncDatabase = async (force = false) => {
    try {
        await sequelize.sync({ force, alter: !force });
        console.log('✅ Database synchronized successfully');
    } catch (error) {
        console.error('❌ Error synchronizing database:', error);
    }
};

module.exports = {
    sequelize,
    Category,
    Era,
    Vehicle,
    VehicleImage,
    VehicleSpecification,
    syncDatabase
};
