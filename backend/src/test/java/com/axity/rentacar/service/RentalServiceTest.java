package com.axity.rentacar.service;

import com.axity.rentacar.dto.RentalRequestDTO;
import com.axity.rentacar.dto.ReturnRequestDTO;
import com.axity.rentacar.model.*;
import com.axity.rentacar.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

// Pruebas automáticas para revisar que el negocio de rentas funcione sin errores
class RentalServiceTest {

    private RentalRepository rentalRepository;
    private CustomerRepository customerRepository;
    private VehicleRepository vehicleRepository;
    private EmployeeRepository employeeRepository;
    private RentalService rentalService;

    @BeforeEach
    void setUp() {
        rentalRepository = Mockito.mock(RentalRepository.class);
        customerRepository = Mockito.mock(CustomerRepository.class);
        vehicleRepository = Mockito.mock(VehicleRepository.class);
        employeeRepository = Mockito.mock(EmployeeRepository.class);
        rentalService = new RentalService(rentalRepository, customerRepository, vehicleRepository, employeeRepository);
    }

    @Test
    void deberiaCrearRentaYMarcarVehiculoComoRentado() {
        Customer customer = new Customer();
        customer.setId(1L);
        customer.setFullName("Cliente Prueba");

        VehicleCategory category = new VehicleCategory();
        category.setName("Sedán");
        category.setDailyRate(new BigDecimal("950.00"));

        Vehicle vehicle = new Vehicle();
        vehicle.setId(1L);
        vehicle.setBrand("Kia");
        vehicle.setModel("K3");
        vehicle.setCategory(category);
        vehicle.setStatus(VehicleStatus.DISPONIBLE);

        Employee employee = new Employee();
        employee.setId(1L);
        employee.setEmployeeNumber("EMP-001");

        when(customerRepository.findById(1L)).thenReturn(Optional.of(customer));
        when(vehicleRepository.findById(1L)).thenReturn(Optional.of(vehicle));
        when(employeeRepository.findByEmployeeNumber("EMP-001")).thenReturn(Optional.of(employee));
        when(rentalRepository.save(any(Rental.class))).thenAnswer(inv -> inv.getArgument(0));

        RentalRequestDTO request = new RentalRequestDTO();
        request.setCustomerId(1L);
        request.setVehicleId(1L);
        request.setStartDate(LocalDate.now());
        request.setEndDate(LocalDate.now().plusDays(3));

        Rental result = rentalService.createRental(request, "EMP-001");

        assertEquals(new BigDecimal("2850.00"), result.getTotalAmount());
        assertEquals(VehicleStatus.RENTADO, vehicle.getStatus());
        assertEquals("ACTIVA", result.getStatus());
    }

    @Test
    void noDebePermitirRentarAutoEnMantenimiento() {
        Customer customer = new Customer();
        customer.setId(1L);

        Vehicle vehicle = new Vehicle();
        vehicle.setId(2L);
        vehicle.setBrand("Hyundai");
        vehicle.setModel("Venue");
        vehicle.setStatus(VehicleStatus.EN_MANTENIMIENTO);

        when(customerRepository.findById(1L)).thenReturn(Optional.of(customer));
        when(vehicleRepository.findById(2L)).thenReturn(Optional.of(vehicle));

        RentalRequestDTO request = new RentalRequestDTO();
        request.setCustomerId(1L);
        request.setVehicleId(2L);
        request.setStartDate(LocalDate.now());
        request.setEndDate(LocalDate.now().plusDays(2));

        assertThrows(IllegalArgumentException.class, () -> rentalService.createRental(request, "EMP-001"));
    }

    @Test
    void debeMandarAutoAMantenimientoSiSeDevuelveConFalla() {
        Vehicle vehicle = new Vehicle();
        vehicle.setId(1L);
        vehicle.setStatus(VehicleStatus.RENTADO);

        Rental rental = new Rental();
        rental.setId(10L);
        rental.setStatus("ACTIVA");
        rental.setVehicle(vehicle);

        when(rentalRepository.findById(10L)).thenReturn(Optional.of(rental));
        when(rentalRepository.save(any(Rental.class))).thenAnswer(inv -> inv.getArgument(0));

        ReturnRequestDTO returnRequest = new ReturnRequestDTO();
        returnRequest.setHasMechanicalFailure(true);
        returnRequest.setReturnNotes("Ruido en frenos delanteros");

        Rental finished = rentalService.returnVehicle(10L, returnRequest);

        assertEquals("FINALIZADA", finished.getStatus());
        assertEquals(VehicleStatus.EN_MANTENIMIENTO, vehicle.getStatus());
    }
}
