package com.axity.rentacar.service;

import com.axity.rentacar.dto.ReportSummaryDTO;
import com.axity.rentacar.dto.VehicleDTO;
import com.axity.rentacar.model.Rental;
import com.axity.rentacar.repository.RentalRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

// Junta los números importantes del negocio para mostrarlos en reportes
@Service
public class ReportService {

    private final RentalRepository rentalRepository;
    private final VehicleService vehicleService;

    public ReportService(RentalRepository rentalRepository, VehicleService vehicleService) {
        this.rentalRepository = rentalRepository;
        this.vehicleService = vehicleService;
    }

    public ReportSummaryDTO getBusinessReport() {
        List<Rental> allRentals = rentalRepository.findAllByOrderByIdDesc();
        List<Rental> activeRentals = rentalRepository.findByStatusOrderByIdDesc("ACTIVA");
        List<VehicleDTO> fleet = vehicleService.findAll();

        long availableCount = fleet.stream().filter(v -> "DISPONIBLE".equals(v.getStatus())).count();
        long rentedCount = fleet.stream().filter(v -> "RENTADO".equals(v.getStatus())).count();
        long maintenanceCount = fleet.stream().filter(v -> "EN_MANTENIMIENTO".equals(v.getStatus())).count();

        BigDecimal totalRevenue = allRentals.stream()
                .map(Rental::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        ReportSummaryDTO report = new ReportSummaryDTO();
        report.setTotalRentals(allRentals.size());
        report.setActiveRentalsCount(activeRentals.size());
        report.setCompletedRentalsCount(allRentals.size() - activeRentals.size());
        report.setAvailableVehiclesCount(availableCount);
        report.setRentedVehiclesCount(rentedCount);
        report.setMaintenanceVehiclesCount(maintenanceCount);
        report.setTotalRevenue(totalRevenue);
        report.setActiveRentals(activeRentals);
        report.setAllRentals(allRentals);
        report.setFleetStatus(fleet);

        return report;
    }
}
