package com.axity.rentacar.dto;

import jakarta.validation.constraints.NotBlank;

// Paquete de datos que manda la pantalla cuando alguien intenta iniciar sesión
public class LoginRequest {

    @NotBlank(message = "El número de empleado es obligatorio")
    private String employeeNumber;

    @NotBlank(message = "La contraseña es obligatorio")
    private String password;

    public String getEmployeeNumber() { return employeeNumber; }
    public void setEmployeeNumber(String employeeNumber) { this.employeeNumber = employeeNumber; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
