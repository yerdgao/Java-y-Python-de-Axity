package com.axity.rentacar.controller;

import com.axity.rentacar.dto.RentalRequestDTO;
import com.axity.rentacar.dto.ReturnRequestDTO;
import com.axity.rentacar.model.Rental;
import com.axity.rentacar.service.RentalService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Rutas web para abrir rentas y registrar devoluciones
@RestController
@RequestMapping("/api/rentals")
public class RentalController {

    private final RentalService rentalService;

    public RentalController(RentalService rentalService) {
        this.rentalService = rentalService;
    }

    @GetMapping
    public ResponseEntity<List<Rental>> getAllRentals() {
        return ResponseEntity.ok(rentalService.findAll());
    }

    @GetMapping("/active")
    public ResponseEntity<List<Rental>> getActiveRentals() {
        return ResponseEntity.ok(rentalService.findActive());
    }

    @PostMapping
    public ResponseEntity<Rental> createRental(@Valid @RequestBody RentalRequestDTO request,
                                               Authentication authentication) {
        String employeeNumber = authentication.getName();
        return ResponseEntity.ok(rentalService.createRental(request, employeeNumber));
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<Rental> returnVehicle(@PathVariable Long id,
                                                @RequestBody ReturnRequestDTO request) {
        return ResponseEntity.ok(rentalService.returnVehicle(id, request));
    }
}
