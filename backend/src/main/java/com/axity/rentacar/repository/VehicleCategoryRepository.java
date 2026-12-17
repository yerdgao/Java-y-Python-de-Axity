package com.axity.rentacar.repository;

import com.axity.rentacar.model.VehicleCategory;
import org.springframework.data.jpa.repository.JpaRepository;

// Ayudante que consulta las categorías Económico, Sedán y SUV
public interface VehicleCategoryRepository extends JpaRepository<VehicleCategory, Long> {
}
