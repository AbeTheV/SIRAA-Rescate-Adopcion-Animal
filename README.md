
# SIRAA – Sistema Integral de Rescate y Adopción Animal

![Estado](https://img.shields.io/badge/Estado-Desplegado-success)
![React](https://img.shields.io/badge/Frontend-React-61DAFB)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1)
![Render](https://img.shields.io/badge/Deploy-Render-46E3B7)
![Gitflow](https://img.shields.io/badge/Workflow-Gitflow-orange)

## Información académica

| Campo | Información |
|---|---|
| Universidad | Universidad Técnica de Manabí (UTM) |
| Carrera | Tecnologías de la Información |
| Asignatura | Desarrollo de Sistemas Informáticos |
| Estudiante | Abrahan Isaac Velásquez Ferrín |
| Período académico | 2026-2 |
| Proyecto | SIRAA |
| Modalidad | Desarrollo de aplicación web Full Stack |

## 1. Descripción del proyecto

SIRAA es un sistema informático orientado a la gestión de los procesos de rescate, atención y adopción de animales.

El proyecto surge como una propuesta académica de arquitectura lógica de software y evoluciona progresivamente hasta convertirse en una aplicación web Full Stack desplegada en infraestructura en la nube.

La versión actual permite registrar, consultar, actualizar y eliminar expedientes de rescate animal mediante una interfaz web responsive conectada a una API REST y una base de datos PostgreSQL.

## 2. Aplicación desplegada

La aplicación puede consultarse mediante los siguientes enlaces:

| Servicio | Enlace |
|---|---|
| Frontend | https://siraa-frontend.onrender.com |
| Backend | https://siraa-backend.onrender.com |
| Repositorio GitHub | https://github.com/AbeTheV/SIRAA-Rescate-Adopcion-Animal |

El frontend y el backend se encuentran desplegados en Render, mientras que la persistencia de datos se realiza mediante PostgreSQL alojado en Neon.

Los servicios gratuitos pueden presentar tiempos de espera durante la primera solicitud después de un período de inactividad.

## 3. Objetivos

### Objetivo general

Desarrollar una aplicación web Full Stack para gestionar expedientes de rescate animal mediante tecnologías modernas de desarrollo, bases de datos y servicios de infraestructura en la nube.

### Objetivos específicos

- Diseñar la arquitectura lógica del sistema mediante UML.
- Aplicar patrones de diseño de software.
- Implementar interfaces web reutilizables y adaptables.
- Desarrollar una API REST.
- Implementar operaciones CRUD.
- Integrar el frontend con el backend.
- Garantizar la persistencia de información mediante PostgreSQL.
- Desplegar la aplicación en servicios en la nube.
- Aplicar buenas prácticas de control de versiones mediante Gitflow.

## 4. Actores del sistema

El diseño conceptual contempla los siguientes actores:

- Ciudadano o reportante.
- Voluntario.
- Veterinario.
- Administrador del refugio.

La implementación actual se concentra en la gestión general de expedientes de rescate. La autenticación y diferenciación de permisos por actor se contemplan como mejoras futuras.

## 5. Funcionalidades implementadas

- Registro de nuevos rescates.
- Consulta de expedientes almacenados.
- Clasificación de animales por especie.
- Registro de ubicación y fecha del hallazgo.
- Clasificación por nivel de urgencia.
- Actualización del estado del rescate.
- Edición de información y descripción.
- Eliminación de expedientes con confirmación.
- Validación de datos.
- Mensajes de confirmación y error.
- Persistencia de información en PostgreSQL.
- Interfaz adaptable a dispositivos móviles.
- Comunicación mediante API REST.
- Despliegue automático desde GitHub.

## 6. Arquitectura del sistema

### 6.1. Arquitectura lógica

El diseño conceptual propone cuatro capas:

1. Presentación.
2. Control.
3. Lógica de negocio.
4. Datos.

### 6.2. Arquitectura Full Stack implementada

```mermaid
flowchart TD
    U["Usuario - Computador o móvil"]
    F["Frontend - React + Vite"]
    B["Backend - Node.js + Express"]
    D[("PostgreSQL - Neon")]

    U <-->|HTTPS| F
    F <-->|API REST / JSON| B
    B <-->|SQL / TLS| D
```

El frontend y el backend se despliegan como servicios independientes en Render.

La comunicación entre ambos componentes se realiza mediante solicitudes HTTP sobre HTTPS y el intercambio de información en formato JSON.

El backend gestiona la lógica de procesamiento, validación y acceso a la base de datos.

## 7. Tecnologías utilizadas

| Categoría | Tecnología |
|---|---|
| Lenguaje de marcado | HTML5 |
| Estilos | CSS3 |
| Lenguaje de programación | JavaScript |
| Frontend | React |
| Herramienta de construcción | Vite |
| Backend | Node.js |
| Framework backend | Express |
| Base de datos inicial | SQLite |
| Base de datos actual | PostgreSQL |
| Base de datos en la nube | Neon |
| Despliegue | Render |
| Comunicación | API REST / JSON |
| Control de versiones | Git |
| Repositorio remoto | GitHub |
| Flujo de trabajo | Gitflow |
| Entorno de desarrollo | Visual Studio Code |
| Modelado | UML |

## 8. Patrones de diseño

Durante la fase de diseño conceptual se propusieron los siguientes patrones:

### Singleton

Se plantea mediante la clase `GestorRescates` para centralizar el acceso a la gestión de expedientes.

### Observer

Se plantea mediante `ObservadorRescate` y `NotificadorRescate` para gestionar notificaciones relacionadas con nuevos rescates.

### Factory Method

Se plantea mediante `FabricaExpedientes` y `FabricaExpedientesConcreta` para delegar la creación de expedientes según la especie del animal.

Estos patrones forman parte del diseño UML original y constituyen antecedentes para futuras ampliaciones de la implementación.

## 9. Diagramas UML

El proyecto incorpora:

- Diagrama de casos de uso.
- Diagrama de clases.
- Diagrama de secuencia.
- Diagrama de arquitectura lógica general.

Los archivos correspondientes se encuentran en la carpeta `diagramas/`.

## 10. Design System y UI Kit

Se desarrolló una biblioteca de componentes visuales reutilizables mediante HTML5 y CSS3.

### Paleta de colores

| Variable | Color | Uso |
|---|---|---|
| --color-primary | #207E60 | Acciones principales |
| --color-secondary | #3D719B | Acciones secundarias |
| --color-success | #21845B | Estados satisfactorios |
| --color-warning | #D99024 | Advertencias |
| --color-danger | #C54242 | Acciones de peligro |

### Componentes visuales

- Botones principales, secundarios y de peligro.
- Formularios.
- Tarjetas.
- Etiquetas de estado.
- Indicadores de urgencia.
- Tablas de información.
- Mensajes de confirmación y error.

### Accesibilidad y diseño responsive

- Etiquetas asociadas a campos de formulario.
- Estados visibles de foco.
- Validación de campos obligatorios.
- Distribución mediante CSS Grid y Flexbox.
- Adaptación mediante media queries.
- Compatibilidad del UI Kit con `prefers-reduced-motion`.
- Adaptación de formularios a pantallas móviles.

### Validación CSS del UI Kit

Durante la actividad correspondiente se utilizó el Servicio de Validación CSS del W3C.

Resultados obtenidos:

- Errores: 0.
- Advertencias: 4.

Estos resultados corresponden al UI Kit original y no representan una auditoría completa de la aplicación final.

## 11. Estructura del repositorio

```text
SIRAA/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── rescateController.js
│   │   ├── models/
│   │   │   └── rescateModel.js
│   │   └── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── FormularioRescate.jsx
│   │   │   └── ListaRescates.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── diagramas/
├── documentacion/
├── evidencias/
├── ui-kit/
├── web/
└── README.md
```

La estructura muestra los principales archivos y directorios del proyecto.

## 12. API REST

La API REST permite gestionar los expedientes de rescate mediante operaciones CRUD.

| Método HTTP | Endpoint | Operación |
|---|---|---|
| GET | /api/rescates | Consultar rescates |
| GET | /api/rescates/:id | Consultar un rescate |
| POST | /api/rescates | Registrar un rescate |
| PUT | /api/rescates/:id | Actualizar un rescate |
| DELETE | /api/rescates/:id | Eliminar un rescate |

### Ejemplo de objeto JSON

```json
{
  "nombre": "Luna",
  "especie": "Perro",
  "ubicacion": "Manta - Tarqui",
  "fecha_hallazgo": "2026-12-26",
  "urgencia": "Baja",
  "descripcion": "Animal en evaluación para adopción.",
  "estado": "En evaluación para adopción"
}
```

### Niveles de urgencia

- Alta.
- Media.
- Baja.

### Estados del rescate

- Rescatado.
- En observación.
- En tratamiento.
- En evaluación para adopción.
- Adoptado.

## 13. Base de datos

Inicialmente, el backend utilizaba SQLite como mecanismo de almacenamiento local.

Posteriormente, se realizó la migración hacia PostgreSQL mediante Neon para disponer de almacenamiento persistente independiente de los servicios de despliegue.

### Campos principales del expediente

| Campo | Descripción |
|---|---|
| id | Identificador del rescate |
| nombre | Nombre del animal |
| especie | Especie del animal |
| ubicacion | Lugar del hallazgo |
| fecha_hallazgo | Fecha del rescate |
| urgencia | Nivel de prioridad |
| descripcion | Información complementaria |
| estado | Situación actual del rescate |

## 14. Instalación y ejecución local

### Requisitos

- Node.js compatible con las dependencias del proyecto.
- npm.
- Git.
- Base de datos PostgreSQL.
- Editor de código.

### 14.1. Clonar el repositorio

```bash
git clone https://github.com/AbeTheV/SIRAA-Rescate-Adopcion-Animal.git
cd SIRAA-Rescate-Adopcion-Animal
git checkout develop
```

### 14.2. Configurar el backend

```bash
cd backend
npm install
```

Crear un archivo `.env` local con la configuración correspondiente a la base de datos.

Ejemplo de configuración sin credenciales reales:

```env
PORT=3000
DATABASE_URL=postgresql://USUARIO:CONTRASENA@HOST/BASE_DE_DATOS?sslmode=require
```

Ejecutar el servidor:

```bash
node src/server.js
```

### 14.3. Configurar el frontend

Desde una segunda terminal, ubicada en la raíz del proyecto:

```bash
cd frontend
npm install
```

Crear el archivo `.env` con la URL de la API correspondiente al entorno local.


Ejemplo de configuración para desarrollo local:

```env
VITE_API_URL=http://localhost:3000
```

Para el entorno de producción se utiliza:

```env
VITE_API_URL=https://siraa-backend.onrender.com
```


Ejecutar:

```bash
npm run dev
```

Acceder a la dirección proporcionada por Vite, normalmente:

```text
http://localhost:5173
```

### 14.4. Generar la compilación de producción

```bash
npm run build
```

Los archivos compilados se generan en el directorio `dist/` del frontend.

## 15. Despliegue en la nube

### Frontend

- Plataforma: Render.
- Tipo de servicio: Static Site.
- Tecnología: React y Vite.
- Directorio de publicación: `dist`.
- URL: https://siraa-frontend.onrender.com

### Backend

- Plataforma: Render.
- Tipo de servicio: Web Service.
- Tecnología: Node.js y Express.
- URL: https://siraa-backend.onrender.com

### Base de datos

- Plataforma: Neon.
- Motor: PostgreSQL.
- Almacenamiento persistente en la nube.
- Conexión mediante variables de entorno.

## 16. Seguridad y configuración

Se incorporaron medidas básicas de configuración y protección:

- Uso de variables de entorno.
- Exclusión de archivos `.env` mediante `.gitignore`.
- Separación entre frontend, backend y base de datos.
- Validación de datos recibidos por la API.
- Confirmación antes de eliminar registros.
- Comunicación HTTPS en los servicios desplegados.

Las credenciales de PostgreSQL deben mantenerse exclusivamente en el backend.

Las variables de entorno del frontend no deben contener contraseñas ni secretos, debido a que pueden quedar expuestas en la compilación de la aplicación.

La versión actual constituye un prototipo académico y requiere controles adicionales de autenticación y autorización antes de utilizarse en un entorno operativo real.

## 17. Pruebas funcionales

| Prueba | Resultado |
|---|---|
| Registro de rescates | Satisfactorio |
| Consulta de rescates | Satisfactorio |
| Actualización de rescates | Satisfactorio |
| Eliminación de rescates | Satisfactorio |
| Integración frontend-backend | Satisfactorio |
| Persistencia de información | Satisfactorio |
| Validación del formato de fechas | Satisfactorio tras corrección |
| Despliegue del frontend | Satisfactorio |
| Despliegue del backend | Satisfactorio |
| Visualización desde computador | Satisfactorio |
| Visualización desde dispositivo móvil | Satisfactorio |
| Despliegue automático de actualizaciones | Satisfactorio |

Las pruebas corresponden a verificaciones funcionales realizadas durante el desarrollo del prototipo.

## 18. Control de versiones mediante Gitflow

El proyecto utiliza Git y GitHub para gestionar el historial de desarrollo.

### Ramas principales

- `master`: rama principal del repositorio.
- `develop`: integración de avances.
- `feature/*`: desarrollo de funcionalidades y documentación.

### Ramas de desarrollo utilizadas

- `feature/documentacion-uml`
- `feature/maquetacion-html`
- `feature/ui-kit`
- `feature/responsive-layout`
- `feature/backend-api`
- `feature/fullstack-deploy`

### Commits destacados

| Commit | Descripción |
|---|---|
| 3169251 | Implementación del diseño responsive |
| f863e35 | Implementación del backend REST |
| 89fce06 | Implementación del frontend React |
| 9a09d29 | Migración a PostgreSQL Neon |
| 0bdef47 | Protección de configuración del frontend |
| c6319cf | Corrección de fechas y mejora del formulario |
| 2259c7c | Integración del Pull Request #11 |

### Integración Full Stack

El Pull Request #11 incorpora cuatro commits relacionados con la integración del frontend, backend, base de datos y despliegue.

Enlace:

https://github.com/AbeTheV/SIRAA-Rescate-Adopcion-Animal/pull/11

## 19. Evidencias

La carpeta `evidencias/` contiene capturas relacionadas con las diferentes etapas del desarrollo.

Las evidencias documentan aspectos como:

- Diseño de interfaces.
- Implementación responsive.
- Pruebas de la API REST.
- Integración Full Stack.
- Control de versiones.
- Despliegue de la aplicación.

## 20. Evolución del proyecto

| Etapa | Estado |
|---|---|
| Diseño conceptual y UML | Completado |
| Patrones de diseño conceptual | Completado |
| Maquetación HTML5 | Completado |
| Design System y UI Kit | Completado |
| Diseño responsive | Completado |
| Desarrollo del backend | Completado |
| Implementación de API REST | Completado |
| Desarrollo del frontend React | Completado |
| Integración Full Stack | Completado |
| Migración a PostgreSQL | Completado |
| Despliegue en la nube | Completado |
| Pruebas funcionales básicas | Completado |

## 21. Limitaciones y mejoras futuras

- Implementar autenticación de usuarios.
- Incorporar autorización basada en roles.
- Gestionar voluntarios y veterinarios.
- Implementar expedientes clínicos.
- Incorporar fotografías de animales.
- Implementar solicitudes de adopción.
- Incorporar notificaciones automáticas.
- Desarrollar estadísticas en el panel principal.
- Incorporar pruebas automatizadas.
- Realizar auditorías de seguridad y accesibilidad.
- Mejorar la gestión de errores y registros de actividad.
- Optimizar la experiencia en dispositivos móviles.

## 22. Estado actual del proyecto

SIRAA constituye un prototipo académico funcional de aplicación web Full Stack, con operaciones CRUD, persistencia de información y despliegue en servicios de infraestructura en la nube.

El sistema permite demostrar la integración de los conocimientos adquiridos durante las diferentes etapas de la asignatura Desarrollo de Sistemas Informáticos.

No constituye todavía un sistema de producción destinado a gestionar información real de una organización.

## 23. Autor

**Abrahan Isaac Velásquez Ferrín**

Universidad Técnica de Manabí

Carrera de Tecnologías de la Información

Asignatura: Desarrollo de Sistemas Informáticos

Período académico 2026-2

---

**SIRAA | Sistema Integral de Rescate y Adopción Animal**

Proyecto académico Full Stack – UTM 2026.
