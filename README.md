# Sistema de Renta de Vehículos

Sistema web integral desarrollado para gestionar el ciclo completo de renta temporal de vehículos en sucursal (consulta de flotilla, registro de clientes, asignación de rentas, devoluciones y reportes operativos), protegido mediante autenticación JWT con rol único `EMPLOYEE`.

## 1. Herramientas y Versiones Utilizadas

* **Base de Datos:** PostgreSQL 17 (ejecutada localmente mediante Docker Compose)
* **Backend:** Java 21, Maven 3.9+, Spring Boot 4.2.0, Spring Security, Spring Data JPA, JJWT 0.12.6, JUnit 5 + Mockito
* **Frontend:** Angular 22, Node.js 24 LTS, TypeScript, CSS moderno (diseño inspirado en Hertz México)
* **Control de Versiones:** Git

## 2. Instrucciones de Configuración y Ejecución

### Paso 1: Levantar la Base de Datos en Docker
En la carpeta raíz del proyecto, ejecuta:
```bash
docker compose up -d
```
El contenedor cargará automáticamente `database/ddl.sql` y `database/dml.sql` al iniciar por primera vez.

### Paso 2: Ejecutar el Backend (Java / Spring Boot)
Abre una terminal en la carpeta `backend/` y ejecuta:
```bash
mvn clean test
mvn spring-boot:run
```
El servidor iniciará en `http://localhost:8080`.

### Paso 3: Ejecutar el Frontend (Angular)
Abre otra terminal en la carpeta `frontend/` y ejecuta:
```bash
npm install
ng serve
```
Abre tu navegador en `http://localhost:4200`.

### Credenciales de Acceso Inicial (Rol EMPLOYEE)
* **Número de empleado:** `EMP-001`
* **Contraseña:** `axity2026`

## 3. Explicación General del Sistema

El sistema digitaliza la atención presencial en mostrador:
1. El empleado inicia sesión y recibe un token JWT.
2. Verifica la disponibilidad de la flotilla (Económico: Nissan March, Sedán: Kia K3, SUV: Venue Hyundai). Los autos no disponibles muestran el estado **"En mantenimiento"** o **"Rentado"**.
3. Registra o selecciona al cliente (nombre completo, dirección, fecha de nacimiento, teléfono).
4. Genera la renta calculando automáticamente el monto total según los días y la tarifa de la categoría. El vehículo pasa a estado `RENTADO`.
5. Al finalizar el periodo, registra la devolución indicando si el auto regresa en buen estado (`DISPONIBLE`) o con fallas mecánicas (`EN_MANTENIMIENTO`).
6. Consulta reportes operativos de rentas realizadas, rentas activas y disponibilidad actual.

## 4. Patrones de Diseño Utilizados

* **Arquitectura en Capas (Layered Architecture):** Separación estricta entre `Controller` (exposición REST), `Service` (reglas de negocio), `Repository` (acceso a datos) y `Model/DTO`.
* **DTO (Data Transfer Object):** Desacopla las entidades de base de datos de las respuestas JSON y valida entradas.
* **Repository Pattern:** Abstracción de consultas SQL mediante Spring Data JPA.
* **Singleton / Dependency Injection:** Gestión de servicios y beans mediante el contenedor IoC de Spring.
* **Filter Chain / Interceptor:** Validación transversal de tokens JWT tanto en el backend (`OncePerRequestFilter`) como en Angular (`HttpInterceptorFn`).

```text
[Angular SPA] --(HTTP + Bearer JWT)--> [JwtFilter] --> [REST Controller] --> [Service (Reglas)] --> [JPA Repository] --> [PostgreSQL 17]
```
