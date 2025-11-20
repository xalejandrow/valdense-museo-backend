# Instrucciones de Instalación de MySQL

## Opción 1: MySQL Installer (Recomendado para Windows)

### Descarga e Instalación

1. **Descargar MySQL Installer**
   - Ve a: https://dev.mysql.com/downloads/installer/
   - Descarga "mysql-installer-community" (versión web o completa)

2. **Ejecutar el Instalador**
   - Ejecuta el archivo descargado
   - Selecciona "Developer Default" o "Server only"
   - Haz clic en "Next" y "Execute" para descargar componentes

3. **Configuración del Servidor**
   - **Type and Networking**: Deja los valores por defecto (Puerto 3306)
   - **Authentication Method**: Selecciona "Use Strong Password Encryption"
   - **Accounts and Roles**: 
     - Establece una contraseña para el usuario `root`
     - **IMPORTANTE**: Guarda esta contraseña, la necesitarás
   - **Windows Service**: Deja marcado "Start MySQL Server at System Startup"
   - Haz clic en "Execute" para aplicar la configuración

4. **Verificar Instalación**
   ```powershell
   mysql --version
   ```

### Crear la Base de Datos

Una vez instalado MySQL, ejecuta estos comandos:

```powershell
# 1. Conectarse a MySQL (te pedirá la contraseña de root)
mysql -u root -p

# 2. Una vez dentro de MySQL, ejecuta el script de inicialización
source c:/Users/alew/Documents/ProgramacionPurebas/valdense-museo-backend/config/db-init.sql

# 3. Verifica que las tablas se crearon
USE heritage_harvest;
SHOW TABLES;

# 4. Verifica los datos de ejemplo
SELECT * FROM categories;
SELECT * FROM eras;
SELECT * FROM vehicles;

# 5. Salir de MySQL
exit;
```

### Alternativa: Ejecutar el script desde PowerShell

```powershell
# Ejecutar el script directamente
mysql -u root -p < c:\Users\alew\Documents\ProgramacionPurebas\valdense-museo-backend\config\db-init.sql
```

---

## Opción 2: XAMPP (Incluye MySQL + phpMyAdmin)

Si prefieres una interfaz gráfica:

1. **Descargar XAMPP**
   - Ve a: https://www.apachefriends.org/
   - Descarga la versión para Windows

2. **Instalar y Ejecutar**
   - Instala XAMPP
   - Abre el Panel de Control de XAMPP
   - Inicia el módulo "MySQL"

3. **Usar phpMyAdmin**
   - Abre tu navegador y ve a: http://localhost/phpmyadmin
   - Haz clic en "Import" (Importar)
   - Selecciona el archivo `db-init.sql`
   - Haz clic en "Go" (Ejecutar)

---

## Configuración del Backend

Después de crear la base de datos, configura el archivo `.env`:

```bash
# En la carpeta valdense-museo-backend, crea un archivo .env
cd c:\Users\alew\Documents\ProgramacionPurebas\valdense-museo-backend

# Crea el archivo .env con este contenido:
```

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_aqui
DB_NAME=heritage_harvest
DB_PORT=3306

# Server Configuration
PORT=5000
NODE_ENV=development

# Upload Configuration
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880
```

**IMPORTANTE**: Reemplaza `tu_contraseña_aqui` con la contraseña que estableciste para el usuario root de MySQL.

---

## Verificación Rápida

Para verificar que todo funciona:

```powershell
# 1. Verifica que MySQL está corriendo
mysql -u root -p -e "SELECT VERSION();"

# 2. Verifica que la base de datos existe
mysql -u root -p -e "SHOW DATABASES LIKE 'heritage_harvest';"

# 3. Verifica las tablas
mysql -u root -p heritage_harvest -e "SHOW TABLES;"
```

---

## Solución de Problemas Comunes

### Error: "mysql no se reconoce como comando"

Agrega MySQL al PATH de Windows:
1. Busca "Variables de entorno" en Windows
2. En "Variables del sistema", encuentra "Path"
3. Agrega: `C:\Program Files\MySQL\MySQL Server 8.0\bin`
4. Reinicia PowerShell

### Error: "Access denied for user 'root'@'localhost'"

Verifica que estás usando la contraseña correcta que estableciste durante la instalación.

### Puerto 3306 ya en uso

Otro servicio está usando el puerto. Puedes:
- Detener el otro servicio
- Cambiar el puerto de MySQL en la configuración

---

## Próximos Pasos

Una vez que MySQL esté instalado y la base de datos creada:

1. Configura el archivo `.env` en el backend
2. Inicia el servidor backend: `npm run dev`
3. Inicia el frontend: `npm run dev`
4. ¡Empieza a usar la aplicación!
