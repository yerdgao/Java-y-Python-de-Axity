package com.axity.rentacar.dto;

import com.axity.rentacar.model.Rental;
import java.math.BigDecimal;
import java.util.List;

// Paquete con todos los números y listas para la pantalla de reportes
public class ReportSummaryDTO {
    private long totalRentals;
    private long activeRentalsCount;
    private long completedRentalsCount;
    private long availableVehiclesCount;
    private long rentedVehiclesCount;
    private long maintenanceVehiclesCount;
    private BigDecimal totalRevenue;
    private List<Rental> activeRentals;
    private List<Rental> allRentals;
    private List<VehicleDTO> fleetStatus;

    public long getTotalRentals() { return totalRentals; }
    public void setTotalRentals(long totalRentals) { this.totalRentals = totalRentals; }
    public long getActiveRentalsCount() { return activeRentalsCount; }
    public void setActiveRentalsCount(long activeRentalsCount) { this.activeRentalsCount = activeRentalsCount; }
    public long getCompletedRentalsCount() { return completedRentalsCount; }
    public void setCompletedRentalsCount(long completedRentalsCount) { this.completedRentalsCount = completedRentalsCount; }
    public long getAvailableVehiclesCount() { return availableVehiclesCount; }
    public void setAvailableVehiclesCount(long availableVehiclesCount) { this.availableVehiclesCount = availableVehiclesCount; }
    public long getRentedVehiclesCount() { return rentedVehiclesCount; }
    public void setRentedVehiclesCount(long rentedVehiclesCount) { this.rentedVehiclesCount = rentedVehiclesCount; }
    public long getMaintenanceVehiclesCount() { return maintenanceVehiclesCount; }
    public void setMaintenanceVehiclesCount(long maintenanceVehiclesCount) { this.maintenanceVehiclesCount = maintenanceVehiclesCount; }
    public BigDecimal getTotalRevenue() { return totalRevenue; }
    public void setTotalRevenue(BigDecimal totalRevenue) { this.totalRevenue = totalRevenue; }
    public List<Rental> getActiveRentals() { return activeRentals; }
    public void setActiveRentals(List<Rental> activeRentals) { this.activeRentals = activeRentals; }
    public List<Rental> getAllRentals() { return allRentals; }
    public void setAllRentals(List<Rental> allRentals) { this.allRentals = allRentals; }
    public List<VehicleDTO> getFleetStatus() { return fleetStatus; }
    public void setFleetStatus(List<VehicleDTO> fleetStatus) { this.fleetStatus = fleetStatus; }
}
