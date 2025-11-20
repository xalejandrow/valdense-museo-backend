# Heritage Harvest Backend API

Backend API REST para el sistema de gestión de vehículos históricos Heritage Harvest, construido con Node.js, Express y Sequelize ORM.

## 🚀 Tecnologías

- **Node.js** + **Express** - Framework web
- **Sequelize** - ORM para MySQL
- **MySQL** - Base de datos relacional
- **Multer** - Manejo de archivos/imágenes
- **Express Validator** - Validación de datos

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- MySQL (v5.7 o superior)
- npm o yarn

## 🔧 Instalación

### 1. Instalar MySQL

Si aún no tienes MySQL instalado, sigue las instrucciones en [MYSQL_SETUP.md](./MYSQL_SETUP.md)

### 2. Clonar e Instalar Dependencias

```bash
cd valdense-museo-backend
npm install
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de MySQL:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_aqui
DB_NAME=heritage_harvest
DB_PORT=3306

PORT=5000
NODE_ENV=development

UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880
```

### 4. Inicializar la Base de Datos

**Opción A: Usar Sequelize (Recomendado)**

Sequelize creará automáticamente las tablas cuando inicies el servidor:

```bash
npm run dev
```

Para poblar la base de datos con datos de ejemplo:

```bash
npm run seed
```

**Opción B: Usar SQL Script Manual**

Si prefieres crear las tablas manualmente:

```bash
mysql -u root -p < config/db-init.sql
```

## 🏃 Ejecutar el Servidor

### Modo Desarrollo (con auto-reload)

```bash
npm run dev
```

### Modo Producción

```bash
npm start
```

El servidor estará disponible en `http://localhost:5000`

## 📚 API Endpoints

### Vehículos

- `GET /api/vehicles` - Listar todos los vehículos
  - Query params: `category_id`, `era_id`, `status`, `search`, `year_from`, `year_to`
- `GET /api/vehicles/:id` - Obtener un vehículo específico
- `POST /api/vehicles` - Crear un nuevo vehículo
- `PUT /api/vehicles/:id` - Actualizar un vehículo
- `DELETE /api/vehicles/:id` - Eliminar un vehículo

### Categorías

- `GET /api/categories` - Listar todas las categorías
- `GET /api/categories/:id` - Obtener una categoría específica
- `POST /api/categories` - Crear una nueva categoría
- `PUT /api/categories/:id` - Actualizar una categoría
- `DELETE /api/categories/:id` - Eliminar una categoría

### Eras/Períodos

- `GET /api/eras` - Listar todas las eras
- `GET /api/eras/:id` - Obtener una era específica
- `POST /api/eras` - Crear una nueva era
- `PUT /api/eras/:id` - Actualizar una era
- `DELETE /api/eras/:id` - Eliminar una era

### Imágenes

- `POST /api/images/upload` - Subir una imagen
- `GET /api/images/vehicle/:vehicleId` - Obtener imágenes de un vehículo
- `PUT /api/images/:id/primary` - Establecer imagen como principal
- `DELETE /api/images/:id` - Eliminar una imagen

### Utilidades

- `GET /api/health` - Health check del servidor
- `GET /` - Información de la API

## 📝 Ejemplos de Uso

### Crear un Vehículo

```bash
curl -X POST http://localhost:5000/api/vehicles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Deere Model A",
    "model": "Model A",
    "manufacturer": "John Deere",
    "year": 1934,
    "category_id": 1,
    "era_id": 3,
    "engine_type": "2 cilindros horizontales",
    "horsepower": "24 HP",
    "weight_kg": 1800,
    "status": "restored",
    "description": "Tractor icónico de la era de la Depresión",
    "specifications": [
      {"key": "Transmisión", "value": "4 velocidades"},
      {"key": "Combustible", "value": "Gasolina"}
    ]
  }'
```

### Subir una Imagen

```bash
curl -X POST http://localhost:5000/api/images/upload \
  -F "image=@/path/to/image.jpg" \
  -F "vehicle_id=1" \
  -F "is_primary=true" \
  -F "caption=Vista frontal del tractor"
```

### Filtrar Vehículos

```bash
# Por categoría
curl "http://localhost:5000/api/vehicles?category_id=1"

# Por búsqueda
curl "http://localhost:5000/api/vehicles?search=John%20Deere"

# Por rango de años
curl "http://localhost:5000/api/vehicles?year_from=1920&year_to=1940"
```

## 🗂️ Estructura del Proyecto

```
valdense-museo-backend/
├── config/
│   ├── database.js          # Configuración de Sequelize
│   └── db-init.sql          # Script SQL alternativo
├── models/
│   ├── Category.js          # Modelo de Categoría
│   ├── Era.js               # Modelo de Era
│   ├── Vehicle.js           # Modelo de Vehículo
│   ├── VehicleImage.js      # Modelo de Imagen
│   ├── VehicleSpecification.js  # Modelo de Especificación
│   └── index.js             # Asociaciones y exportaciones
├── routes/
│   ├── vehicles.js          # Rutas de vehículos
│   ├── categories.js        # Rutas de categorías
│   ├── eras.js              # Rutas de eras
│   └── images.js            # Rutas de imágenes
├── middleware/
│   ├── upload.js            # Configuración de Multer
│   └── validation.js        # Validaciones
├── seeders/
│   └── seed.js              # Script de datos iniciales
├── uploads/                 # Directorio de imágenes subidas
├── .env.example             # Plantilla de variables de entorno
├── .gitignore
├── package.json
├── server.js                # Punto de entrada
└── README.md
```

## 🔄 Modelos y Relaciones

### Relaciones de Base de Datos

- **Category** → **Vehicle** (One-to-Many)
- **Era** → **Vehicle** (One-to-Many)
- **Vehicle** → **VehicleImage** (One-to-Many, CASCADE delete)
- **Vehicle** → **VehicleSpecification** (One-to-Many, CASCADE delete)

### Modelos Sequelize

Todos los modelos incluyen:
- Validaciones automáticas
- Timestamps (created_at, updated_at)
- Asociaciones definidas
- Índices para optimización

## 🛠️ Comandos Útiles

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start

# Poblar base de datos con datos de ejemplo
npm run seed

# Ver logs del servidor
# Los logs se muestran en la consola
```

## 🔒 Seguridad

- Validación de datos en todos los endpoints
- Sanitización de inputs
- Límites de tamaño de archivos
- CORS configurado
- Variables de entorno para credenciales

## 🐛 Solución de Problemas

### Error: "Database connection failed"

- Verifica que MySQL esté corriendo
- Revisa las credenciales en `.env`
- Asegúrate de que la base de datos `heritage_harvest` exista

### Error: "Cannot find module 'sequelize'"

```bash
npm install
```

### Error al subir imágenes

- Verifica que el directorio `uploads/` tenga permisos de escritura
- Revisa el tamaño del archivo (máximo 5MB por defecto)

## 📄 Licencia

ISC

## 👥 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request
