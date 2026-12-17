# Guía de Pruebas del Aplicativo y Notas de Alcance

## 1. Secuencia de Pruebas Manuales (End-to-End)

1. **Verificación de Base de Datos:**
   * Ejecutar `docker compose up -d`.
   * Confirmar que existen 3 categorías (`Económico`, `Sedán`, `SUV`), 6 vehículos precargados (incluyendo Nissan March, Kia K3 y Venue Hyundai, unos disponibles y otros marcados como `EN_MANTENIMIENTO`), 2 empleados y 3 clientes.
2. **Prueba de Seguridad JWT:**
   * Intentar acceder en Angular a `/dashboard` sin iniciar sesión -> Debe redirigir a `/login`.
   * Iniciar sesión con `EMP-001` y `axity2026`.
3. **Prueba de Flotilla y Estado "En mantenimiento":**
   * Ir a la sección **Flotilla**.
   * Verificar que los vehículos no disponibles muestran claramente la etiqueta **"En mantenimiento"** y tienen deshabilitado el botón de rentar.
4. **Prueba de Alta de Cliente:**
   * Ir a **Clientes**, registrar un nuevo cliente mayor de edad y comprobar que aparece en el listado.
   * Intentar registrar un menor de edad -> El backend debe devolver HTTP 400 con mensaje claro.
5. **Prueba de Renta:**
   * Ir a **Rentas y Devoluciones**, seleccionar un cliente y un vehículo disponible (ej. Kia K3), elegir fechas y confirmar.
   * Validar que el vehículo cambia a estado `RENTADO` y desaparece del selector de autos disponibles.
6. **Prueba de Devolución:**
   * En la tabla de **Rentas Activas**, presionar **Registrar Devolución**.
   * Probar devolver un auto con la casilla *"Reportar falla mecánica"* marcada -> Verificar que el auto queda en estado **"En mantenimiento"**.
7. **Prueba de Reportes:**
   * Ir al **Panel / Reportes** y verificar los contadores de rentas realizadas, rentas activas y vehículos disponibles vs. en mantenimiento.

## 2. Notas sobre Versiones y Alcance

* **Compatibilidad Spring Boot 4.2.0 / Angular 22:** El `pom.xml` y `package.json` están configurados siguiendo las versiones solicitadas en la guía de evaluación. En caso de ejecutar en un entorno local donde Maven o npm aún no tengan caché de releases recientes, asegúrese de contar con conexión a internet en la primera descarga de dependencias.
* **Imágenes de vehículos:** La interfaz utiliza tarjetas gráficas vectoriales y estilos visuales inspirados en Hertz México para evitar enlaces rotos externos en entornos offline.
