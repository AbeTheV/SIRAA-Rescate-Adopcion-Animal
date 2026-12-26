
# SIRAA - Backend API REST

## Descripción

Backend del Sistema Integral de Rescate y Adopción Animal (SIRAA), desarrollado para la Actividad 8 de Desarrollo de Sistemas Informáticos de la Universidad Técnica de Manabí.

## Tecnologías

- Node.js
- Express.js
- SQLite
- better-sqlite3
- dotenv
- cors

## Arquitectura

El proyecto separa sus responsabilidades mediante:

- `src/config/`: configuración de la base de datos.
- `src/models/`: acceso y operaciones sobre los datos.
- `src/controllers/`: lógica de las peticiones HTTP.
- `src/routes/`: definición de los endpoints REST.
- `src/app.js`: configuración de Express.
- `src/server.js`: inicialización del servidor.

## Instalación

Desde la carpeta backend:

```bash
npm install
```

Crear un archivo `.env` a partir de `.env.example` y configurar las variables necesarias.

## Ejecución

```bash
node src/server.js
```

Servidor local:

http://localhost:3000

## Endpoints REST

| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/rescates | Listar rescates |
| GET | /api/rescates/:id | Consultar rescate |
| POST | /api/rescates | Crear rescate |
| PUT | /api/rescates/:id | Actualizar rescate |
| DELETE | /api/rescates/:id | Eliminar rescate |

## Pruebas

Las operaciones CRUD fueron verificadas con cURL mediante peticiones HTTP.

Se comprobaron respuestas exitosas de creación, consulta, actualización y eliminación.

## Seguridad y configuración

Las variables de entorno se documentan mediante `.env.example`.

El archivo `.env`, las dependencias y los datos locales que correspondan deben excluirse del control de versiones mediante `.gitignore`.

No se deben publicar credenciales reales.

## Control de versiones

Rama de desarrollo: `feature/backend-api`.

Los cambios se integrarán a `develop` mediante Pull Request.

## Autor

Abrahan Isaac Velásquez Ferrín

Universidad Técnica de Manabí

Carrera: Tecnologías de la Información

Asignatura: Desarrollo de Sistemas Informáticos

Año: 2026
