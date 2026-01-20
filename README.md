# Full-Stack ToDo Monorepo (Layered Architecture)

Este proyecto es una aplicación de lista de tareas (ToDo) robusta, construida bajo una **Arquitectura en Capas (Layered Architecture)** y gestionada dentro de un **Monorepo**. El objetivo principal es demostrar la separación de responsabilidades, el uso de tipos compartidos y una comunicación eficiente entre el Frontend y el Backend.

---

## Arquitectura del Sistema

Decidimos implementar una arquitectura (Layered Architecture) en capas para garantizar que el sistema sea escalable, testeable y fácil de mantener.



### Capas del Proyecto:
* **Presentation Layer (Web):** Desarrollada con **React 19**, **Vite** y **Tailwind CSS**. Se encarga puramente de la interfaz y la captura de eventos.
* **Client Data Layer:** Gestionada por **TanStack Query**, encargada del caching, sincronización de datos y manejo de estados asíncronos.
* **Backend Entry Point (API):** Un servidor **Fastify** que actúa como controlador y puerta de enlace (Gateway) para las peticiones del cliente.
* **Service Layer:** Contiene la lógica de negocio central, aislando las reglas de la aplicación de la infraestructura de transporte (HTTP).
* **Data Layer (Persistence):** Uso de **Drizzle ORM** con **PostgreSQL**. Se encarga de la comunicación directa con la base de datos y la gestión del esquema.

---

## 🛠️ Tecnologías Utilizadas

### Core
- **Monorepo:** pnpm Workspaces
- **Lenguaje:** TypeScript (Tipado estricto compartido)
- **Base de Datos:** PostgreSQL corriendo en Docker

### Frontend
- **Framework:** React 19
- **Estilos:** Tailwind CSS
- **Iconos:** Lucide React
- **Data Fetching:** TanStack Query (v5)

### Backend
- **Framework:** Fastify
- **ORM:** Drizzle ORM
- **Seguridad:** CORS Middleware

---

## 🚀 Guía de Inicio Rápido

Sigue estos pasos para levantar el entorno de desarrollo local.

### 1. Requisitos Previos
- Docker y Docker Desktop
- Node.js v20+
- pnpm (`npm install -g pnpm`)

### 2. Levantar la Infraestructura
Inicia el contenedor de la base de datos:
```bash
docker-compose up -d

```

### 3. Instalar Dependencias

Desde la raíz del proyecto:

```bash
pnpm install

```

### 4. Sincronizar Base de Datos

Ejecuta las migraciones/push para crear las tablas en PostgreSQL:

```bash
pnpm --filter @todo/db db:push

```

### 5. Iniciar Aplicaciones

Lanza el frontend y el backend simultáneamente:

```bash
pnpm dev

```

---

## 📁 Estructura del Monorepo

```text
├── apps/
│   ├── api/          # Backend Fastify (Service Layer & Entry Point)
│   └── web/          # Frontend React (Presentation Layer)
├── packages/
│   └── db/           # Configuración de Drizzle, Esquema y Tipos compartidos
├── docker-compose.yml
└── pnpm-workspace.yaml

```

---

## 💡 Funcionalidades Implementadas

* [x] **CRUD Completo:** Crear, Leer, Actualizar y Borrar tareas.
* [x] **Edición Inline:** Doble click para editar el nombre de la tarea.
* [x] **Estado en Tiempo Real:** Checkbox para marcar tareas completadas sincronizado con la DB.
* [x] **Arquitectura Profesional:** Separación clara entre lógica de negocio y transporte.
