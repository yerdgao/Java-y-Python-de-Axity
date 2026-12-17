package com.axity.rentacar;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Esta es la clase principal que enciende todo el programa en Java
@SpringBootApplication
public class RentacarApplication {

    public static void main(String[] args) {
        // Aquí arranca el servidor web
        SpringApplication.run(RentacarApplication.class, args);
    }
}
