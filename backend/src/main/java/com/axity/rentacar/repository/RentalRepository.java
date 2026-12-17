package com.axity.rentacar.repository;

import com.axity.rentacar.model.Rental;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

// Ayudante que consulta las rentas que están abiertas o ya cerradas
public interface RentalRepository extends JpaRepository<Rental, Long> {
    List<Rental> findByStatusOrderByIdDesc(String status);
    List<Rental> findAllByOrderByIdDesc();
}
