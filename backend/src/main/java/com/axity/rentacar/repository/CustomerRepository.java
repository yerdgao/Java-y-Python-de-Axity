package com.axity.rentacar.repository;

import com.axity.rentacar.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

// Ayudante que guarda y busca clientes en la base de datos
public interface CustomerRepository extends JpaRepository<Customer, Long> {
}
