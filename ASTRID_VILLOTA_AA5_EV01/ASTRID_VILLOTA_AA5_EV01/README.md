# SACM - API REST (Node.js, Express, MongoDB)

Proyecto de evidencia GA7-220501096-AA5-EV01
Autor: Astrid Villota

## Descripción
API REST para el Sistema de Agendamiento de Citas Médicas (SACM) con endpoints de:
- Registro de usuario (POST /api/auth/register)
- Inicio de sesión (POST /api/auth/login)
- CRUD de citas (GET, POST, PUT, DELETE /api/appointments)

## Requisitos
- Node.js >= 16
- MongoDB en ejecución

## Instalación
1. Clonar repositorio
2. `npm install`
3. Copiar `.env.example` a `.env` y configurar MONGODB_URI y JWT_SECRET
4. `npm run dev` (usa nodemon) o `npm start`

## Endpoints principales
- `POST /api/auth/register` : registrar usuario
- `POST /api/auth/login` : iniciar sesión (devuelve token JWT)
- `GET /api/appointments` : listar citas (autenticado)
- `POST /api/appointments` : crear cita (autenticado)
- `PUT /api/appointments/:id` : actualizar cita (autenticado)
- `DELETE /api/appointments/:id` : eliminar cita (autenticado)

## Testing
Se incluye colección Postman en la carpeta `postman/`. Importar y probar.
