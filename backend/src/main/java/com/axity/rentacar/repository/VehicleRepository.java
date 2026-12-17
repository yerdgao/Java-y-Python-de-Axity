package com.axity.rentacar.repository;

import com.axity.rentacar.model.Vehicle;
import com.axity.rentacar.model.VehicleStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

// Ayudante que busca carros según su estado o categoría
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    List<Vehicle> findByStatus(VehicleStatus status);
    List<Vehicle> findByCategoryId(Long categoryId);
    boolean existsByPlate(String plate);
}
