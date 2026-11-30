# IEEE 830 - Especificacion de Requisitos de Software (SRS)
# Proyecto: TECHPRO

## 1. Introduccion

### 1.1 Proposito
Este documento describe los requisitos funcionales y no funcionales del sistema TECHPRO, orientado a la gestion de talleres de servicio tecnico.

### 1.2 Alcance
TECHPRO permite administrar clientes, equipos, ordenes de reparacion, inventario, presupuestos, ventas y reportes. Incluye backend en Django REST Framework y frontend en Angular.

### 1.3 Definiciones
- Orden: registro de servicio tecnico de un equipo.
- Inventario: stock de repuestos y productos.
- Rol: nivel de permisos de un usuario.

## 2. Descripcion general

### 2.1 Perspectiva del producto
Aplicacion web full-stack con API REST. El frontend consume el backend mediante HTTP y JWT en cookies.

### 2.2 Funciones del producto
- Autenticacion y autorizacion por roles.
- CRUD de clientes, proveedores, inventario y ventas.
- Gestion de ordenes de reparacion con estados.
- Reportes y metricas.
- Control de stock y alertas.

### 2.3 Clases de usuarios
- Administrador: acceso completo.
- Tecnico: operacion tecnica.
- Vendedor: operacion comercial.
- Consulta: solo lectura.

### 2.4 Entorno operativo
- Backend: Python, Django, Django REST Framework, PostgreSQL.
- Frontend: Angular, TypeScript, Tailwind CSS.
- Infraestructura: Docker Compose opcional.

## 3. Requisitos de interfaz externa

### 3.1 Interfaz de usuario
- Login y registro.
- Dashboard de taller.
- Modulos de clientes, inventario, proveedores, ventas y reparaciones.
- Reportes.

### 3.2 Interfaz de hardware
- Navegador web moderno.
- Servidor con PostgreSQL.

### 3.3 Interfaz de software
- API REST bajo /api/.
- JWT en cookies HttpOnly.
- Esquema OpenAPI en /api/schema/.

## 4. Requisitos funcionales

### 4.1 Autenticacion
- RF-01: El sistema debe permitir registro de usuarios.
- RF-02: El sistema debe permitir login con email y password.
- RF-03: El sistema debe renovar tokens JWT.
- RF-04: El sistema debe cerrar sesion y revocar refresh token.

### 4.2 Reparaciones
- RF-05: El sistema debe crear, consultar, actualizar y eliminar ordenes de reparacion.
- RF-06: El sistema debe validar estados permitidos.
- RF-07: El sistema debe aislar datos por usuario.

### 4.3 Inventario
- RF-08: El sistema debe gestionar articulos de inventario.
- RF-09: El sistema debe evitar SKU duplicado por usuario.
- RF-10: El sistema debe controlar stock minimo.

### 4.4 Clientes y proveedores
- RF-11: El sistema debe gestionar clientes.
- RF-12: El sistema debe gestionar proveedores.

### 4.5 Ventas
- RF-13: El sistema debe registrar ventas y calcular total.

### 4.6 Reportes
- RF-14: El sistema debe generar metricas de ventas, stock y reparaciones.

### 4.7 Auditoria
- RF-15: El sistema debe registrar cambios de estado y ajustes relevantes.

## 5. Requisitos no funcionales

### 5.1 Seguridad
- Autenticacion JWT en cookies HttpOnly.
- Validacion CSRF.
- Rate limiting en login.
- Control de acceso por rol.
- Cabeceras de seguridad HTTP.

### 5.2 Rendimiento
- Consultas optimizadas con select_related.
- Respuestas JSON ligeras.

### 5.3 Mantenibilidad
- Codigo modular por app.
- Archivos pequenos y legibles.
- Tests automatizados.

### 5.4 Disponibilidad
- Health check en /api/health/.

## 6. Presupuesto estimado

### 6.1 Costos de desarrollo
- Backend: 120 horas x 25 USD = 3000 USD
- Frontend: 120 horas x 25 USD = 3000 USD
- QA y documentacion: 40 horas x 25 USD = 1000 USD

### 6.2 Costos de infraestructura (mensual)
- PostgreSQL: 15 USD
- Servidor backend: 20 USD
- Dominio y SSL: 10 USD

### 6.3 Total estimado
- Desarrollo: 7000 USD
- Infraestructura mensual: 45 USD

## 7. Criterios de aceptacion
- Todos los tests pasan.
- Migraciones aplican en base limpia.
- No hay secretos en el repositorio.
- Documentacion actualizada.