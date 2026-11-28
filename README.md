# TECHPRO

## Descripcion general

TECHPRO es una aplicacion full-stack para la gestion de un taller tecnico.
Incluye frontend en Angular y backend en Django REST Framework.

## Backend (server/)

- Ubicacion: server/
- Tecnologia: Python, Django, Django REST Framework, PostgreSQL.
- Funcionamiento:
  - Expone una API REST bajo /api/.
  - Autentica usuarios con JWT en cookies HttpOnly.
  - Valida entrada con serializers.
  - Normaliza y valida datos en los modelos.
  - Filtra la informacion por usuario autenticado.
  - Genera reportes de ventas, stock, clientes, proveedores y reparaciones.
- Modulos principales:
  - accounts: autenticacion, roles y permisos.
  - repairs: ordenes de reparacion.
  - workshop: clientes, proveedores, inventario y ventas.
  - config: configuracion, entorno y base de datos.

## Frontend (client/)

- Ubicacion: client/
- Tecnologia: Angular y TypeScript estricto.
- Funcionamiento:
  - Presenta formularios para login y registro.
  - Gestiona clientes, proveedores, inventario, ventas y reparaciones.
  - Consume la API REST del backend.
  - Muestra reportes y metricas del taller.
  - Usa servicios para separar logica de componentes.
- Estructura principal:
  - src/app: componentes, servicios e interceptores.
  - src/environments: configuracion de entorno.
  - src/app/*: modulos por dominio (customers, inventory, repairs, reports, sales, suppliers).

## Ejecucion

Backend:
- cd server
- python manage.py migrate
- python manage.py runserver

Frontend:
- cd client
- npm start

Pruebas:
- Backend: python manage.py test
- Frontend: npm test