# Diagramas del Sistema, Algoritmo y Pseudocódigo

## 1. Diagrama Entidad-Relación (DER)

```text
+-----------------------+       +-------------------------+
|   vehicle_categories  |       |        employees        |
+-----------------------+       +-------------------------+
| PK id                 |       | PK id                   |
|    name (UNIQUE)      |       |    employee_number (UQ) |
|    description        |       |    full_name            |
|    daily_rate         |       |    birth_date           |
+-----------+-----------+       |    phone                |
            | 1                 |    password_hash        |
            |                   |    role ('EMPLOYEE')    |
            | *                 +------------+------------+
+-----------+-----------+                    | 1
|       vehicles        |                    |
+-----------------------+                    | *
| PK id                 |       +------------+------------+
| FK category_id        |       |         rentals         |
|    brand              |       +-------------------------+
|    model              | 1   * | PK id                   |
|    plate (UNIQUE)     +-------+ FK vehicle_id           |
|    year               |       | FK customer_id          |
|    features           |       | FK employee_id          |
|    status             |       |    start_date           |
+-----------------------+       |    end_date             |
                                |    actual_return_date   |
+-----------------------+       |    total_amount         |
|       customers       |       |    status ('ACTIVA'/    |
+-----------------------+       |            'FINALIZADA')|
| PK id                 | 1   * |    return_notes         |
|    full_name          +-------+-------------------------+
|    address            |
|    birth_date         |
|    phone              |
+-----------------------+
```

## 2. Diagrama de Flujo del Proceso de Renta y Devolución

```text
[Inicio] --> (Empleado inicia sesión JWT)
                 |
                 v
        [Consulta Disponibilidad]
                 |
        ¿Vehículo DISPONIBLE? --No--> [Muestra "En mantenimiento" / "Rentado"]
                 | Sí
                 v
        [Selecciona/Registra Cliente]
                 |
                 v
        [Registra Periodo de Renta] --> (Calcula Tarifa y Cambia Auto a RENTADO)
                 |
                 v
        [Cliente usa el vehículo]
                 |
                 v
        [Registra Devolución] --> ¿Presenta falla mecánica?
                                    |--Sí--> [Estado = EN_MANTENIMIENTO]
                                    |--No--> [Estado = DISPONIBLE]
```

## 3. Pseudocódigo: Proceso de Renta y Devolución

```text
ALGORITMO RegistrarRenta(clienteId, vehiculoId, empleadoId, fechaInicio, fechaFin)
    vehiculo <- BuscarVehiculoPorId(vehiculoId)
    SI vehiculo NO EXISTE ENTONCES
        LANZAR Error("Vehículo no encontrado")
    FIN SI

    SI vehiculo.estado != "DISPONIBLE" ENTONCES
        LANZAR Error("El vehículo no está disponible para renta")
    FIN SI

    cliente <- BuscarClientePorId(clienteId)
    SI Edad(cliente.fechaNacimiento) < 18 ENTONCES
        LANZAR Error("El cliente debe ser mayor de edad")
    FIN SI

    SI fechaFin < fechaInicio ENTONCES
        LANZAR Error("La fecha de fin no puede ser menor a la de inicio")
    FIN SI

    dias <- CalcularDias(fechaInicio, fechaFin)
    SI dias == 0 ENTONCES dias <- 1 FIN SI

    montoTotal <- dias * vehiculo.categoria.tarifaDiaria

    renta <- NuevaRenta(cliente, vehiculo, empleadoId, fechaInicio, fechaFin, montoTotal, "ACTIVA")
    vehiculo.estado <- "RENTADO"

    Guardar(vehiculo)
    Guardar(renta)
    RETORNAR renta
FIN ALGORITMO

ALGORITMO RegistrarDevolucion(rentaId, tieneFallaMecanica, observaciones)
    renta <- BuscarRentaPorId(rentaId)
    SI renta.estado != "ACTIVA" ENTONCES
        LANZAR Error("La renta ya fue finalizada")
    FIN SI

    renta.fechaDevolucionReal <- FechaActual()
    renta.estado <- "FINALIZADA"
    renta.observaciones <- observaciones

    SI tieneFallaMecanica == VERDADERO ENTONCES
        renta.vehiculo.estado <- "EN_MANTENIMIENTO"
    SINO
        renta.vehiculo.estado <- "DISPONIBLE"
    FIN SI

    Guardar(renta.vehiculo)
    Guardar(renta)
    RETORNAR renta
FIN ALGORITMO
```
