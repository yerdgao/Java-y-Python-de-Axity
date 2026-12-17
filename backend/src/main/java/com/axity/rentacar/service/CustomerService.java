package com.axity.rentacar.service;

import com.axity.rentacar.dto.CustomerDTO;
import com.axity.rentacar.model.Customer;
import com.axity.rentacar.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Period;
import java.util.List;

// Aquí están las reglas para registrar, actualizar y consultar clientes
@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    @Value("${app.business.min-customer-age:18}")
    private int minCustomerAge;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public List<Customer> findAll() {
        return customerRepository.findAll();
    }

    public Customer create(CustomerDTO dto) {
        validateCustomerAge(dto.getBirthDate());

        Customer customer = new Customer();
        customer.setFullName(dto.getFullName().trim());
        customer.setAddress(dto.getAddress().trim());
        customer.setBirthDate(dto.getBirthDate());
        customer.setPhone(dto.getPhone().trim());

        return customerRepository.save(customer);
    }

    public Customer update(Long id, CustomerDTO dto) {
        Customer existing = customerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("No se encontró el cliente con ID " + id));

        validateCustomerAge(dto.getBirthDate());

        existing.setFullName(dto.getFullName().trim());
        existing.setAddress(dto.getAddress().trim());
        existing.setBirthDate(dto.getBirthDate());
        existing.setPhone(dto.getPhone().trim());

        return customerRepository.save(existing);
    }

    private void validateCustomerAge(LocalDate birthDate) {
        int age = Period.between(birthDate, LocalDate.now()).getYears();
        if (age < minCustomerAge) {
            throw new IllegalArgumentException("El cliente debe tener al menos " + minCustomerAge + " años para rentar");
        }
    }
}
