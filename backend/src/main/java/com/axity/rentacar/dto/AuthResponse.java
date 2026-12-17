package com.axity.rentacar.dto;

// Respuesta que le devolvemos al navegador cuando el empleado entra correctamente
public class AuthResponse {
    private String token;
    private String employeeNumber;
    private String fullName;
    private String role;

    public AuthResponse(String token, String employeeNumber, String fullName, String role) {
        this.token = token;
        this.employeeNumber = employeeNumber;
        this.fullName = fullName;
        this.role = role;
    }

    public String getToken() { return token; }
    public String getEmployeeNumber() { return employeeNumber; }
    public String getFullName() { return fullName; }
    public String getRole() { return role; }
}
