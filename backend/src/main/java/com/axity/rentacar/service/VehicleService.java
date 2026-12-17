package com.axity.rentacar.service;

import com.axity.rentacar.dto.VehicleDTO;
import com.axity.rentacar.model.Vehicle;
import com.axity.rentacar.model.VehicleCategory;
import com.axity.rentacar.model.VehicleStatus;
import com.axity.rentacar.repository.VehicleCategoryRepository;
import com.axity.rentacar.repository.VehicleRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

// Lógica para administrar la flotilla y controlar qué carros están disponibles o en mantenimiento
@Service
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final VehicleCategoryRepository categoryRepository;

    public VehicleService(VehicleRepository vehicleRepository, VehicleCategoryRepository categoryRepository) {
        this.vehicleRepository = vehicleRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<VehicleDTO> findAll() {
        return vehicleRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<VehicleDTO> findAvailable() {
        return vehicleRepository.findByStatus(VehicleStatus.DISPONIBLE).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<VehicleCategory> findAllCategories() {
        return categoryRepository.findAll();
    }

    public VehicleDTO create(VehicleDTO dto) {
        if (vehicleRepository.existsByPlate(dto.getPlate().trim().toUpperCase())) {
            throw new IllegalArgumentException("Ya existe un vehículo registrado con esa placa");
        }

        VehicleCategory category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new IllegalArgumentException("La categoría elegida no existe"));

        Vehicle vehicle = new Vehicle();
        vehicle.setCategory(category);
        vehicle.setBrand(dto.getBrand().trim());
        vehicle.setModel(dto.getModel().trim());
        vehicle.setPlate(dto.getPlate().trim().toUpperCase());
        vehicle.setModelYear(dto.getModelYear());
        vehicle.setFeatures(dto.getFeatures().trim());

        if (dto.getStatus() != null && !dto.getStatus().isBlank()) {
            vehicle.setStatus(VehicleStatus.valueOf(dto.getStatus()));
        } else {
            vehicle.setStatus(VehicleStatus.DISPONIBLE);
        }

        return toDTO(vehicleRepository.save(vehicle));
    }

    public VehicleDTO updateStatus(Long id, String newStatus) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Vehículo no encontrado"));

        if (vehicle.getStatus() == VehicleStatus.RENTADO) {
            throw new IllegalArgumentException("No puedes cambiar el estado manualmente mientras el auto está rentado");
        }

        VehicleStatus targetStatus;
        try {
            targetStatus = VehicleStatus.valueOf(newStatus.toUpperCase());
        } catch (Exception e) {
            throw new IllegalArgumentException("Estado no válido. Usa DISPONIBLE o EN_MANTENIMIENTO");
        }

        if (targetStatus == VehicleStatus.RENTADO) {
            throw new IllegalArgumentException("Para poner un auto como rentado debes registrar una renta");
        }

        vehicle.setStatus(targetStatus);
        return toDTO(vehicleRepository.save(vehicle));
    }

    public VehicleDTO toDTO(Vehicle vehicle) {
        VehicleDTO dto = new VehicleDTO();
        dto.setId(vehicle.getId());
        dto.setCategoryId(vehicle.getCategory().getId());
        dto.setCategoryName(vehicle.getCategory().getName());
        dto.setDailyRate(vehicle.getCategory().getDailyRate());
        dto.setBrand(vehicle.getBrand());
        dto.setModel(vehicle.getModel());
        dto.setPlate(vehicle.getPlate());
        dto.setModelYear(vehicle.getModelYear());
        dto.setFeatures(vehicle.getFeatures());
        dto.setStatus(vehicle.getStatus().name());

        if (vehicle.getStatus() == VehicleStatus.DISPONIBLE) {
            dto.setDisplayStatus("Disponible");
        } else if (vehicle.getStatus() == VehicleStatus.EN_MANTENIMIENTO) {
            dto.setDisplayStatus("En mantenimiento");
        } else {
            dto.setDisplayStatus("Rentado (En mantenimiento al cierre)");
        }

        return dto;
    }
}
