# Tynpu Allocations - Backend API

Este proyecto es el backend para la aplicación **Tynpu Allocations**, una herramienta diseñada para la gestión de consultores, proyectos y asignaciones de horarios. Construido con **NestJS**, ofrece una arquitectura robusta, escalable y segura.

## 🏗️ Arquitectura y Diseño

El proyecto está diseñado siguiendo los principios de la **Arquitectura Hexagonal (Puertos y Adaptadores)** y **Clean Architecture**, lo que permite un desacoplamiento total entre la lógica de negocio y las tecnologías externas (Base de Datos, Frameworks, etc).

- **Dominio (Domain):** Contiene la lógica de negocio pura, entidades y las interfaces (puertos) de los repositorios. No tiene dependencias externas.
- **Aplicación (Application):** Orquestadores de la lógica (servicios/casos de uso) que conectan el dominio con el mundo exterior.
- **Infraestructura (Infrastructure):** Contiene las implementaciones técnicas (adaptadores) como TypeORM para MySQL, Controladores de NestJS y Mappers.

---

## 🚀 Tecnologías Principales

- **Framework:** NestJS (Node.js)
- **Base de Datos:** MySQL / MariaDB
- **ORM:** TypeORM
- **Autenticación:** JWT (JSON Web Tokens) & Passport.js
- **Seguridad:** Bcrypt para hashing de contraseñas
- **Validación:** Class-validator & Class-transformer

## 📋 Requisitos Previos

- [Node.js](https://nodejs.org/) (v18 o superior recomendado)
- [npm](https://www.npmjs.com/)
- Una instancia de **MySQL** corriendo localmente o en la nube.

## ⚙️ Configuración del Proyecto

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/jeanPierreR99/tynpu-server.git
   cd tynpu-server
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Variables de Entorno:**
   Crea un archivo `.env` en la raíz del proyecto basándote en el archivo `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Asegúrate de configurar correctamente los datos de tu base de datos:
   ```env
   DATABASE_HOST=localhost
   DATABASE_PORT=3306
   DATABASE_USER=tu_usuario
   DATABASE_PASSWORD=tu_password
   DATABASE_NAME=db_tynpu
   JWT_SECRET=tu_secreto_super_seguro
   ```

## 🏗️ Ejecución

### Desarrollo
```bash
npm run start:dev
```

### Producción
```bash
npm run build
npm run start:prod
```

## 🧪 Seeding de Datos (Carga Inicial)

El proyecto cuenta con un sistema de **Auto-Seeding**. Al iniciar la aplicación por primera vez (`npm run start:dev`), el sistema verificará si la base de datos está vacía y cargará automáticamente:

- **1 Usuario Administrador** (para login).
- **15 Proyectos** de prueba.
- **15 Consultores** con perfiles y roles diversos.

### Credenciales de Acceso (Default):
- **Usuario:** `admin@example.com`
- **Contraseña:** `123456`

## 🛣️ Endpoints Principales

- `POST /auth/login`: Autenticación y obtención de token JWT.
- `GET /consultants`: Listado paginado de consultores.
- `GET /projects`: Listado de proyectos activos.
- `POST /allocations`: Gestión de asignaciones de consultores a proyectos.

## 🛠️ Estructura del Proyecto

El código sigue una arquitectura modular y limpia:
- `src/modules/auth`: Autenticación y seeding.
- `src/modules/consultants`: Entidades, servicios y controladores para consultores.
- `src/modules/projects`: Gestión de proyectos y asignaciones.
- `src/common`: Decoradores, guards y utilidades compartidas.


