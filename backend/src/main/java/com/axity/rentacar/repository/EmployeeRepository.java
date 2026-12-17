package com.axity.rentacar.repository;

import com.axity.rentacar.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

// Ayudante que busca empleados en la base de datos
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    Optional<Employee> findByEmployeeNumber(String employeeNumber);
}
