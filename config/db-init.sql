-- Heritage Harvest Database Initialization Script
-- Run this script after installing MySQL

-- Create database
CREATE DATABASE IF NOT EXISTS heritage_harvest CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE heritage_harvest;

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Eras/Periods Table
CREATE TABLE IF NOT EXISTS eras (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE,
  start_year INT NOT NULL,
  end_year INT NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Vehicles Table
CREATE TABLE IF NOT EXISTS vehicles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  model VARCHAR(100),
  manufacturer VARCHAR(100),
  year INT NOT NULL,
  category_id INT NOT NULL,
  era_id INT NOT NULL,
  engine_type VARCHAR(100),
  horsepower VARCHAR(50),
  weight_kg INT,
  status ENUM('original', 'restored', 'in_restoration', 'operational') DEFAULT 'original',
  description TEXT,
  historical_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
  FOREIGN KEY (era_id) REFERENCES eras(id) ON DELETE RESTRICT,
  INDEX idx_category (category_id),
  INDEX idx_era (era_id),
  INDEX idx_year (year)
);

-- Vehicle Images Table
CREATE TABLE IF NOT EXISTS vehicle_images (
  id INT PRIMARY KEY AUTO_INCREMENT,
  vehicle_id INT NOT NULL,
  image_path VARCHAR(255) NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  caption TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
  INDEX idx_vehicle (vehicle_id)
);

-- Specifications Table
CREATE TABLE IF NOT EXISTS vehicle_specifications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  vehicle_id INT NOT NULL,
  spec_key VARCHAR(100) NOT NULL,
  spec_value TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
  INDEX idx_vehicle (vehicle_id)
);

-- Insert seed data for Categories
INSERT INTO categories (name, description) VALUES
('Tractor', 'Tractores agrícolas de diversas épocas y propósitos'),
('Trilladora', 'Máquinas trilladoras y separadoras de grano'),
('Sembradora', 'Sembradoras y plantadoras de diversos cultivos'),
('Cosechadora', 'Cosechadoras autopropulsadas y de arrastre'),
('Implemento', 'Implementos agrícolas y herramientas especializadas'),
('Arado', 'Arados de diversos tipos y épocas'),
('Rastra', 'Rastras de discos y dientes');

-- Insert seed data for Eras
INSERT INTO eras (name, start_year, end_year, description) VALUES
('1890-1899', 1890, 1899, 'Era pionera de la mecanización agrícola'),
('1900-1919', 1900, 1919, 'Desarrollo temprano de tractores a vapor y queroseno'),
('1920-1939', 1920, 1939, 'Edad de oro de los tractores de combustión interna'),
('1940-1959', 1940, 1959, 'Modernización post-guerra y diesel'),
('1960-1979', 1960, 1979, 'Era moderna con cabinas y sistemas hidráulicos'),
('1980-1999', 1980, 1999, 'Computarización y agricultura de precisión');

-- Insert sample vehicles
INSERT INTO vehicles (name, model, manufacturer, year, category_id, era_id, engine_type, horsepower, weight_kg, status, description, historical_notes) VALUES
(
  'Hart-Parr 18-36',
  '18-36',
  'Hart-Parr',
  1915,
  1,
  2,
  '2 cilindros horizontales',
  '18 HP en barra / 36 HP en correa',
  4500,
  'restored',
  'Pionero en el uso de motores de queroseno, este tractor revolucionó la agricultura mecanizada en las praderas americanas.',
  'Hart-Parr fue el primer fabricante en usar el término "tractor" en 1906.'
),
(
  'McCormick-Deering 10-20',
  '10-20',
  'International Harvester',
  1927,
  1,
  3,
  '4 cilindros verticales',
  '26 HP en toma de fuerza',
  1800,
  'restored',
  'Diseñado para pequeños productores, incluye documentación original del propietario y registros de cosecha.',
  'El 10-20 conectó la mecanización con pequeños productores. Nuestro ejemplar incluye cartas del primer propietario.'
),
(
  'Fordson Model F',
  'Model F',
  'Ford Motor Company',
  1923,
  1,
  3,
  '4 cilindros en línea',
  '20 HP',
  1200,
  'in_restoration',
  'El tractor más vendido de su época, democratizó la mecanización agrícola con su precio accesible.',
  'Henry Ford aplicó técnicas de producción en masa para hacer tractores asequibles.'
),
(
  'John Deere Model B',
  'Model B',
  'John Deere',
  1947,
  1,
  4,
  '2 cilindros horizontales',
  '24 HP en correa',
  1500,
  'operational',
  'Icónico por su sonido distintivo y confiabilidad, este modelo definió la marca John Deere.',
  'El característico sonido "pop-pop" de los motores de 2 cilindros se convirtió en sinónimo de John Deere.'
),
(
  'Trilladora a Vapor Case',
  'Steam Thresher',
  'J.I. Case',
  1912,
  2,
  2,
  'Motor a vapor',
  '65 HP',
  8000,
  'restored',
  'Máquina impresionante que procesaba grano durante las grandes cosechas comunitarias. Incluye caldera original.',
  'Las trilladoras a vapor eran el centro de las cosechas comunitarias, procesando el grano de múltiples granjas.'
),
(
  'Sembradora de Maíz Van Brunt',
  'Corn Planter',
  'Van Brunt Manufacturing',
  1902,
  3,
  1,
  'Tracción animal',
  '2 caballos',
  180,
  'restored',
  'Sembradora de precisión con mecanismo de plato. Incluye manual del operador y catálogo original.',
  'Las sembradoras de precisión revolucionaron la agricultura al permitir espaciado uniforme de semillas.'
);

-- Insert sample specifications
INSERT INTO vehicle_specifications (vehicle_id, spec_key, spec_value) VALUES
(1, 'Cilindrada', '1000 cubic inches'),
(1, 'Velocidad máxima', '3 mph'),
(1, 'Consumo', '8 galones/hora'),
(2, 'Transmisión', '3 velocidades adelante, 1 reversa'),
(2, 'Ancho de vía', '56 pulgadas'),
(3, 'Producción total', 'Más de 750,000 unidades'),
(4, 'Peso en orden de marcha', '3,275 lbs'),
(5, 'Capacidad de procesamiento', '500 bushels por hora'),
(6, 'Número de hileras', '2 hileras');

-- Create user for the application (optional - adjust password as needed)
-- CREATE USER IF NOT EXISTS 'heritage_app'@'localhost' IDENTIFIED BY 'your_secure_password';
-- GRANT ALL PRIVILEGES ON heritage_harvest.* TO 'heritage_app'@'localhost';
-- FLUSH PRIVILEGES;

SELECT 'Database initialized successfully!' AS message;
