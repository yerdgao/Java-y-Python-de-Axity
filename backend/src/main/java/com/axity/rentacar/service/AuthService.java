package com.axity.rentacar.service;

import com.axity.rentacar.dto.AuthResponse;
import com.axity.rentacar.dto.LoginRequest;
import com.axity.rentacar.model.Employee;
import com.axity.rentacar.repository.EmployeeRepository;
import com.axity.rentacar.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

// Lógica para verificar si el empleado existe y su contraseña coincide
@Service
public class AuthService {

    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(EmployeeRepository employeeRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse login(LoginRequest request) {
        Employee employee = employeeRepository.findByEmployeeNumber(request.getEmployeeNumber())
                .orElseThrow(() -> new IllegalArgumentException("Número de empleado o contraseña incorrectos"));

        if (!passwordEncoder.matches(request.getPassword(), employee.getPasswordHash())) {
            throw new IllegalArgumentException("Número de empleado o contraseña incorrectos");
        }

        String token = jwtService.generateToken(employee.getEmployeeNumber(), employee.getRole());
        return new AuthResponse(token, employee.getEmployeeNumber(), employee.getFullName(), employee.getRole());
    }
}
