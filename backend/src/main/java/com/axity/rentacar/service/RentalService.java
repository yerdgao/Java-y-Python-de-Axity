package com.axity.rentacar.service;

import com.axity.rentacar.dto.RentalRequestDTO;
import com.axity.rentacar.dto.ReturnRequestDTO;
import com.axity.rentacar.model.*;
import com.axity.rentacar.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

// Aquí ocurre el corazón del negocio: prestar el carro y recibirlo de vuelta
@Service
public class RentalService {

    private final RentalRepository rentalRepository;
    private final CustomerRepository customerRepository;
    private final VehicleRepository vehicleRepository;
    private final EmployeeRepository employeeRepository;

    public RentalService(RentalRepository rentalRepository,
                         CustomerRepository customerRepository,
                         VehicleRepository vehicleRepository,
                         EmployeeRepository employeeRepository) {
        this.rentalRepository = rentalRepository;
        this.customerRepository = customerRepository;
        this.vehicleRepository = vehicleRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<Rental> findAll() {
        return rentalRepository.findAllByOrderByIdDesc();
    }

    public List<Rental> findActive() {
        return rentalRepository.findByStatusOrderByIdDesc("ACTIVA");
    }

    @Transactional
    public Rental createRental(RentalRequestDTO request, String employeeNumber) {
        if (request.getStartDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("La fecha de inicio no puede ser anterior a hoy");
        }

        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new IllegalArgumentException("La fecha de devolución debe ser igual o posterior al inicio");
        }

        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new IllegalArgumentException("El cliente seleccionado no existe"));

        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() -> new IllegalArgumentException("El vehículo seleccionado no existe"));

        if (vehicle.getStatus() != VehicleStatus.DISPONIBLE) {
            throw new IllegalArgumentException("Este vehículo no está disponible (Estado actual: " + vehicle.getStatus() + ")");
        }

        Employee employee = employeeRepository.findByEmployeeNumber(employeeNumber)
                .orElseThrow(() -> new IllegalArgumentException("Empleado no identificado"));

        long days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate());
        if (days <= 0) {
            days = 1;
        }

        BigDecimal totalAmount = vehicle.getCategory().getDailyRate().multiply(BigDecimal.valueOf(days));

        vehicle.setStatus(VehicleStatus.RENTADO);
        vehicleRepository.save(vehicle);

        Rental rental = new Rental();
        rental.setCustomer(customer);
        rental.setVehicle(vehicle);
        rental.setEmployee(employee);
        rental.setStartDate(request.getStartDate());
        rental.setEndDate(request.getEndDate());
        rental.setTotalAmount(totalAmount);
        rental.setStatus("ACTIVA");

        return rentalRepository.save(rental);
    }

    @Transactional
    public Rental returnVehicle(Long rentalId, ReturnRequestDTO request) {
        Rental rental = rentalRepository.findById(rentalId)
                .orElseThrow(() -> new IllegalArgumentException("La renta indicada no existe"));

        if (!"ACTIVA".equals(rental.getStatus())) {
            throw new IllegalArgumentException("Esta renta ya fue finalizada anteriormente");
        }

        rental.setActualReturnDate(LocalDate.now());
        rental.setStatus("FINALIZADA");
        rental.setReturnNotes(
                (request.getReturnNotes() == null || request.getReturnNotes().isBlank())
                        ? "Devolución registrada sin observaciones"
                        : request.getReturnNotes().trim()
        );

        Vehicle vehicle = rental.getVehicle();

        if (request.isHasMechanicalFailure()) {
            vehicle.setStatus(VehicleStatus.EN_MANTENIMIENTO);
        } else {
            vehicle.setStatus(VehicleStatus.DISPONIBLE);
        }

        vehicleRepository.save(vehicle);
        return rentalRepository.save(rental);
    }
}
