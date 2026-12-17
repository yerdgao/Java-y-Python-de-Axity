package com.axity.rentacar.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

// Datos que se envían cuando un cliente va a rentar un carro
public class RentalRequestDTO {

    @NotNull(message = "Debes elegir un cliente")
    private Long customerId;

    @NotNull(message = "Debes elegir un vehículo")
    private Long vehicleId;

    @NotNull(message = "La fecha de inicio es obligatoria")
    private LocalDate startDate;

    @NotNull(message = "La fecha de fin es obligatoria")
    private LocalDate endDate;

    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }
    public Long getVehicleId() { return vehicleId; }
    public void setVehicleId(Long vehicleId) { this.vehicleId = vehicleId; }
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
}
