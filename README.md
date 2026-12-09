# SIRAA – Sistema Integral de Rescate y Adopción Animal

**Universidad Técnica de Manabí (UTM)**  
**Carrera:** Tecnologías de la Información  
**Asignatura:** Desarrollo de Sistemas Informáticos  
**Unidad 1:** Desarrollo de software: Introducción y Paradigmas de Diseño  
**Estudiante:** Abrahan Isaac Velásquez Ferrín

## Descripción del proyecto

SIRAA es una propuesta de arquitectura lógica de software orientada a gestionar los procesos de rescate, atención y adopción de animales en un refugio.

El sistema permite registrar casos de rescate, clasificar animales según su especie, asignar responsables, actualizar estados, registrar tratamientos veterinarios y gestionar solicitudes de adopción cuando corresponda.

## Actores del sistema

- Ciudadano o reportante.
- Voluntario.
- Veterinario.
- Administrador del refugio.

## Requerimientos principales

- Registrar expedientes de rescate.
- Clasificar animales: perros, gatos y fauna silvestre.
- Asignar voluntarios o veterinarios responsables.
- Consultar y actualizar el estado de los rescates.
- Gestionar tratamientos y adopciones aplicables.
- Notificar automáticamente al personal correspondiente.

## Patrones de diseño

### Singleton

Se utiliza en la clase `GestorRescates` para centralizar el acceso a la gestión de expedientes mediante una instancia única.

### Observer

Se aplica mediante `ObservadorRescate` y `NotificadorRescate`, permitiendo que voluntarios y veterinarios reciban notificaciones sobre nuevos rescates.

### Factory Method

Se aplica mediante `FabricaExpedientes` y `FabricaExpedientesConcreta` para delegar la creación de expedientes según la especie del animal.

## Arquitectura lógica

El diseño propone cuatro capas:

1. Presentación.
2. Control.
3. Lógica de negocio.
4. Datos.

## Diagramas desarrollados

- Diagrama UML de casos de uso.
- Diagrama UML de clases.
- Diagrama UML de secuencia.
- Diagrama de arquitectura lógica general.

Los archivos editables y sus imágenes se encuentran en la carpeta `diagramas`.

## Control de versiones: Gitflow

El proyecto utiliza las siguientes ramas:

- `master`: versión estable del diseño.
- `develop`: integración de avances.
- `feature/documentacion-uml`: desarrollo y documentación del diseño UML.

Los cambios se registran mediante commits y se integran entre ramas siguiendo un flujo de trabajo Gitflow.

## Estado del proyecto

Proyecto académico de diseño conceptual. No corresponde todavía a una aplicación funcional implementada.



---

# Actividad 5 - Design System SIRAA (Unidad 3)

## Descripción

Se desarrolla una biblioteca de componentes visuales reutilizables
(UI Kit) para el Sistema Integral de Rescate y Adopción Animal
(SIRAA), utilizando exclusivamente HTML5 y CSS3 puro.

El objetivo es establecer una identidad visual consistente,
accesible y adaptable para las futuras interfaces del sistema.

## Estructura del UI Kit

ui-kit/
- index.html: catálogo y demostración de componentes.
- style.css: variables, estilos y componentes reutilizables.

## Paleta de colores

| Variable | Color | Uso |
|---|---|---|
| --color-primary | #207E60 | Acciones principales |
| --color-secondary | #3D719B | Acciones secundarias |
| --color-success | #21845B | Estados satisfactorios |
| --color-warning | #D99024 | Advertencias |
| --color-danger | #C54242 | Acciones de peligro |

Los colores se centralizan en el selector :root para facilitar
su mantenimiento y reutilización.

## Componentes implementados

### 1. Botones

Clase base: .btn

Variantes:
- .btn-primary
- .btn-secondary
- .btn-danger

Ejemplo:

```html
<button class="btn btn-primary" type="button">
    Registrar rescate
</button>
```

Los botones implementan efectos :hover, :focus-visible
y :active.

### 2. Formularios

Clases:
- .form-card
- .form-group
- .form-control

Ejemplo:

```html
<label for="animal">Nombre del animal</label>
<input
    class="form-control"
    id="animal"
    name="animal"
    type="text"
    required
>
```

Los campos utilizan bordes, espaciado y estados visuales de foco.

### 3. Tarjetas

Clases:
- .card-grid
- .animal-card
- .card-content

Ejemplo:

```html
<article class="animal-card">
    <div class="card-content">
        <h3>Luna</h3>
        <p>Especie: Perro</p>
    </div>
</article>
```

Se aplican bordes redondeados, sombras y una distribución
adaptable mediante CSS Grid.

### 4. Badges

Clase base: .badge

Variantes:
- .badge-high
- .badge-medium
- .badge-low
- .badge-info
- .badge-success

Ejemplo:

```html
<span class="badge badge-high">
    Urgencia alta
</span>
```

Las etiquetas permiten identificar visualmente niveles
de urgencia y estados del rescate.

## Accesibilidad y adaptabilidad

El UI Kit incorpora:

- Etiquetas label asociadas a controles de formulario.
- Estados visibles de foco mediante :focus y :focus-visible.
- Controles con una altura mínima de 44 píxeles.
- Distribución adaptable mediante CSS Grid y Flexbox.
- Media queries para pantallas de hasta 767 píxeles.
- Compatibilidad con la preferencia prefers-reduced-motion.
- Validación nativa HTML5 de campos obligatorios.

## Validación CSS

Se utilizó el Servicio de Validación CSS del W3C.

Resultado:
- Errores: 0.
- Advertencias: 4, pendientes de revisión detallada.

## Control de versiones

Rama de desarrollo:

feature/ui-kit

Los avances de esta actividad se registrarán mediante commits
descriptivos y se integrarán a la rama develop mediante
un Pull Request.

## Alcance

Esta actividad desarrolla exclusivamente la biblioteca visual
de componentes.

No implementa todavía persistencia de datos, servicios
de servidor ni operaciones reales de rescate.

La integración de estos componentes en las páginas del
sistema se realizará en etapas posteriores del proyecto.
```
