const { Category, Era, Vehicle, VehicleSpecification, sequelize } = require('../models');

const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seeding...');

        // Sync database (this will create tables if they don't exist)
        await sequelize.sync({ force: true }); // WARNING: force: true will drop existing tables
        console.log('✅ Database synchronized');

        // Seed Categories
        console.log('📦 Seeding categories...');
        const categories = await Category.bulkCreate([
            { name: 'Tractor', description: 'Tractores agrícolas de diversas épocas y propósitos' },
            { name: 'Trilladora', description: 'Máquinas trilladoras y separadoras de grano' },
            { name: 'Sembradora', description: 'Sembradoras y plantadoras de diversos cultivos' },
            { name: 'Cosechadora', description: 'Cosechadoras autopropulsadas y de arrastre' },
            { name: 'Implemento', description: 'Implementos agrícolas y herramientas especializadas' },
            { name: 'Arado', description: 'Arados de diversos tipos y épocas' },
            { name: 'Rastra', description: 'Rastras de discos y dientes' }
        ]);
        console.log(`✅ Created ${categories.length} categories`);

        // Seed Eras
        console.log('📅 Seeding eras...');
        const eras = await Era.bulkCreate([
            { name: '1890-1899', start_year: 1890, end_year: 1899, description: 'Era pionera de la mecanización agrícola' },
            { name: '1900-1919', start_year: 1900, end_year: 1919, description: 'Desarrollo temprano de tractores a vapor y queroseno' },
            { name: '1920-1939', start_year: 1920, end_year: 1939, description: 'Edad de oro de los tractores de combustión interna' },
            { name: '1940-1959', start_year: 1940, end_year: 1959, description: 'Modernización post-guerra y diesel' },
            { name: '1960-1979', start_year: 1960, end_year: 1979, description: 'Era moderna con cabinas y sistemas hidráulicos' },
            { name: '1980-1999', start_year: 1980, end_year: 1999, description: 'Computarización y agricultura de precisión' }
        ]);
        console.log(`✅ Created ${eras.length} eras`);

        // Seed Vehicles
        console.log('🚜 Seeding vehicles...');
        const vehicles = await Vehicle.bulkCreate([
            {
                name: 'Hart-Parr 18-36',
                model: '18-36',
                manufacturer: 'Hart-Parr',
                year: 1915,
                category_id: categories[0].id, // Tractor
                era_id: eras[1].id, // 1900-1919
                engine_type: '2 cilindros horizontales',
                horsepower: '18 HP en barra / 36 HP en correa',
                weight_kg: 4500,
                status: 'restored',
                description: 'Pionero en el uso de motores de queroseno, este tractor revolucionó la agricultura mecanizada en las praderas americanas.',
                historical_notes: 'Hart-Parr fue el primer fabricante en usar el término "tractor" en 1906.'
            },
            {
                name: 'McCormick-Deering 10-20',
                model: '10-20',
                manufacturer: 'International Harvester',
                year: 1927,
                category_id: categories[0].id, // Tractor
                era_id: eras[2].id, // 1920-1939
                engine_type: '4 cilindros verticales',
                horsepower: '26 HP en toma de fuerza',
                weight_kg: 1800,
                status: 'restored',
                description: 'Diseñado para pequeños productores, incluye documentación original del propietario y registros de cosecha.',
                historical_notes: 'El 10-20 conectó la mecanización con pequeños productores. Nuestro ejemplar incluye cartas del primer propietario.'
            },
            {
                name: 'Fordson Model F',
                model: 'Model F',
                manufacturer: 'Ford Motor Company',
                year: 1923,
                category_id: categories[0].id, // Tractor
                era_id: eras[2].id, // 1920-1939
                engine_type: '4 cilindros en línea',
                horsepower: '20 HP',
                weight_kg: 1200,
                status: 'in_restoration',
                description: 'El tractor más vendido de su época, democratizó la mecanización agrícola con su precio accesible.',
                historical_notes: 'Henry Ford aplicó técnicas de producción en masa para hacer tractores asequibles.'
            },
            {
                name: 'John Deere Model B',
                model: 'Model B',
                manufacturer: 'John Deere',
                year: 1947,
                category_id: categories[0].id, // Tractor
                era_id: eras[3].id, // 1940-1959
                engine_type: '2 cilindros horizontales',
                horsepower: '24 HP en correa',
                weight_kg: 1500,
                status: 'operational',
                description: 'Icónico por su sonido distintivo y confiabilidad, este modelo definió la marca John Deere.',
                historical_notes: 'El característico sonido "pop-pop" de los motores de 2 cilindros se convirtió en sinónimo de John Deere.'
            },
            {
                name: 'Trilladora a Vapor Case',
                model: 'Steam Thresher',
                manufacturer: 'J.I. Case',
                year: 1912,
                category_id: categories[1].id, // Trilladora
                era_id: eras[1].id, // 1900-1919
                engine_type: 'Motor a vapor',
                horsepower: '65 HP',
                weight_kg: 8000,
                status: 'restored',
                description: 'Máquina impresionante que procesaba grano durante las grandes cosechas comunitarias. Incluye caldera original.',
                historical_notes: 'Las trilladoras a vapor eran el centro de las cosechas comunitarias, procesando el grano de múltiples granjas.'
            },
            {
                name: 'Sembradora de Maíz Van Brunt',
                model: 'Corn Planter',
                manufacturer: 'Van Brunt Manufacturing',
                year: 1902,
                category_id: categories[2].id, // Sembradora
                era_id: eras[0].id, // 1890-1899
                engine_type: 'Tracción animal',
                horsepower: '2 caballos',
                weight_kg: 180,
                status: 'restored',
                description: 'Sembradora de precisión con mecanismo de plato. Incluye manual del operador y catálogo original.',
                historical_notes: 'Las sembradoras de precisión revolucionaron la agricultura al permitir espaciado uniforme de semillas.'
            }
        ]);
        console.log(`✅ Created ${vehicles.length} vehicles`);

        // Seed Specifications
        console.log('📋 Seeding specifications...');
        const specifications = await VehicleSpecification.bulkCreate([
            { vehicle_id: vehicles[0].id, spec_key: 'Cilindrada', spec_value: '1000 cubic inches' },
            { vehicle_id: vehicles[0].id, spec_key: 'Velocidad máxima', spec_value: '3 mph' },
            { vehicle_id: vehicles[0].id, spec_key: 'Consumo', spec_value: '8 galones/hora' },
            { vehicle_id: vehicles[1].id, spec_key: 'Transmisión', spec_value: '3 velocidades adelante, 1 reversa' },
            { vehicle_id: vehicles[1].id, spec_key: 'Ancho de vía', spec_value: '56 pulgadas' },
            { vehicle_id: vehicles[2].id, spec_key: 'Producción total', spec_value: 'Más de 750,000 unidades' },
            { vehicle_id: vehicles[3].id, spec_key: 'Peso en orden de marcha', spec_value: '3,275 lbs' },
            { vehicle_id: vehicles[4].id, spec_key: 'Capacidad de procesamiento', spec_value: '500 bushels por hora' },
            { vehicle_id: vehicles[5].id, spec_key: 'Número de hileras', spec_value: '2 hileras' }
        ]);
        console.log(`✅ Created ${specifications.length} specifications`);

        console.log('');
        console.log('🎉 Database seeding completed successfully!');
        console.log('');
        console.log('Summary:');
        console.log(`  - ${categories.length} categories`);
        console.log(`  - ${eras.length} eras`);
        console.log(`  - ${vehicles.length} vehicles`);
        console.log(`  - ${specifications.length} specifications`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

// Run seeder
seedDatabase();
