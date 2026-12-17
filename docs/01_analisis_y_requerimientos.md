# Análisis de Necesidades, Requerimientos y Reglas de Negocio

## 1. Requerimientos Funcionales (RF)

* **RF-01 Autenticación:** El empleado debe iniciar sesión con su número de empleado y contraseña para obtener un JWT con rol `EMPLOYEE`.
* **RF-02 Gestión de Vehículos:** Permitir listar, registrar, editar y actualizar el estado de los vehículos (`DISPONIBLE`, `RENTADO`, `EN_MANTENIMIENTO`). En pantalla, cualquier vehículo no disponible para renta inmediata por falla o taller se presenta como **"En mantenimiento"**.
* **RF-03 Categorías de Flotilla:** Clasificar vehículos en **Económico** (Nissan March), **Sedán** (Kia K3) y **SUV** (Venue Hyundai), cada una con su tarifa diaria.
* **RF-04 Gestión de Clientes:** Registrar y consultar clientes con nombre completo, dirección, fecha de nacimiento y teléfono.
* **RF-05 Registro de Rentas:** Asignar un vehículo `DISPONIBLE` a un cliente registrado en un rango de fechas válido, calculando el costo total y bloqueando el auto (`RENTADO`).
* **RF-06 Registro de Devoluciones:** Cerrar una renta activa, registrar la fecha real de entrega y definir si el vehículo vuelve a `DISPONIBLE` o pasa a `EN_MANTENIMIENTO` por fallas mecánicas.
* **RF-07 Reportes Básicos:** Consultar listado de rentas realizadas, rentas activas y resumen de disponibilidad de vehículos.

## 2. Requerimientos No Funcionales (RNF)

* **RNF-01 Seguridad:** Endpoints protegidos mediante Spring Security y JWT sin estado (`STATELESS`).
* **RNF-02 Arquitectura Limpia:** Aplicación de principios SOLID, manejo global de excepciones y validación de DTOs.
* **RNF-03 Portabilidad Local:** Base de datos PostgreSQL 17 desplegada en Docker Compose.

## 3. Reglas de Negocio (RN)

* **RN-01 Exclusividad de Vehículo:** Un vehículo con estado `RENTADO` o `EN_MANTENIMIENTO` no puede ser asignado a una nueva renta.
* **RN-02 Integridad de Fechas:** La fecha de fin de renta debe ser igual o posterior a la fecha de inicio; la fecha de inicio no puede ser anterior al día actual.
* **RN-03 Mayoría de Edad del Cliente:** El cliente debe tener al menos 18 años cumplidos al momento de registrarse o rentar.
* **RN-04 Cálculo de Tarifa:** `Total = max(1, días entre inicio y fin) * tarifa_diaria_categoria`.
* **RN-05 Liberación Condicionada:** Al devolver un vehículo, si se reporta falla mecánica, su estado cambia automáticamente a `EN_MANTENIMIENTO`; de lo contrario regresa a `DISPONIBLE`.
