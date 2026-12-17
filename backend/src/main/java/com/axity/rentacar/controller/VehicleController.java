package com.axity.rentacar.controller;

import com.axity.rentacar.dto.VehicleDTO;
import com.axity.rentacar.model.VehicleCategory;
import com.axity.rentacar.service.VehicleService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

// Rutas web para consultar y administrar la flotilla de autos
@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

    private final VehicleService vehicleService;

    public VehicleController(VehicleService vehicleService) {
        this.vehicleService = vehicleService;
    }

    @GetMapping
    public ResponseEntity<List<VehicleDTO>> getAllVehicles() {
        return ResponseEntity.ok(vehicleService.findAll());
    }

    @GetMapping("/available")
    public ResponseEntity<List<VehicleDTO>> getAvailableVehicles() {
        return ResponseEntity.ok(vehicleService.findAvailable());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<VehicleCategory>> getCategories() {
        return ResponseEntity.ok(vehicleService.findAllCategories());
    }

    @PostMapping
    public ResponseEntity<VehicleDTO> createVehicle(@Valid @RequestBody VehicleDTO dto) {
        return ResponseEntity.ok(vehicleService.create(dto));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<VehicleDTO> updateVehicleStatus(@PathVariable Long id,
                                                          @RequestBody Map<String, String> payload) {
        return ResponseEntity.ok(vehicleService.updateStatus(id, payload.get("status")));
    }
}
