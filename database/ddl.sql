-- Este archivo crea todas las tablas donde se va a guardar la información del negocio

-- Primero borramos las tablas si ya existían para empezar limpio
DROP TABLE IF EXISTS rentals CASCADE;
DROP TABLE IF EXISTS vehicles CASCADE;
DROP TABLE IF EXISTS vehicle_categories CASCADE;
DROP TABLE IF EXISTS customers CASCADE;
DROP TABLE IF EXISTS employees CASCADE;

-- Tabla para guardar los empleados que pueden entrar al sistema
CREATE TABLE employees (
    id BIGSERIAL PRIMARY KEY,
    employee_number VARCHAR(30) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    birth_date DATE NOT NULL,
    phone VARCHAR(25) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'EMPLOYEE'
);

-- Tabla para guardar los clientes que rentan autos
CREATE TABLE customers (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    address VARCHAR(255) NOT NULL,
    birth_date DATE NOT NULL,
    phone VARCHAR(25) NOT NULL
);

-- Tabla para separar los tipos de autos y cuánto cuesta cada uno por día
CREATE TABLE vehicle_categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255) NOT NULL,
    daily_rate NUMERIC(10, 2) NOT NULL
);

-- Tabla donde están todos los carros de la empresa
CREATE TABLE vehicles (
    id BIGSERIAL PRIMARY KEY,
    category_id BIGINT NOT NULL,
    brand VARCHAR(80) NOT NULL,
    model VARCHAR(80) NOT NULL,
    plate VARCHAR(20) NOT NULL UNIQUE,
    model_year INT NOT NULL,
    features VARCHAR(255) NOT NULL,
    -- El estado puede ser: DISPONIBLE, RENTADO o EN_MANTENIMIENTO
    status VARCHAR(30) NOT NULL DEFAULT 'DISPONIBLE',
    CONSTRAINT fk_vehicle_category FOREIGN KEY (category_id) REFERENCES vehicle_categories(id)
);

-- Tabla donde se anotan todas las rentas y cuando regresan el carro
CREATE TABLE rentals (
    id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    vehicle_id BIGINT NOT NULL,
    employee_id BIGINT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    actual_return_date DATE,
    total_amount NUMERIC(10, 2) NOT NULL,
    -- El estado puede ser ACTIVA o FINALIZADA
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVA',
    return_notes VARCHAR(255),
    CONSTRAINT fk_rental_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
    CONSTRAINT fk_rental_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
    CONSTRAINT fk_rental_employee FOREIGN KEY (employee_id) REFERENCES employees(id)
);
