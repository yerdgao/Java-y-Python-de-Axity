-- Este archivo mete datos de ejemplo para que el sistema ya tenga información al arrancar

-- Agregamos 2 empleados (la contraseña de ambos es: axity2026)
INSERT INTO employees (employee_number, full_name, birth_date, phone, password_hash, role) VALUES
('EMP-001', 'Carlos Mendoza Rivera', '1992-05-14', '5512345678', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'EMPLOYEE'),
('EMP-002', 'A17_Diana Yered Gaona Ordaz', '1995-09-22', '5587654321', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'EMPLOYEE');

-- Agregamos las 3 categorías pedidas: Económico, Sedán y SUV
INSERT INTO vehicle_categories (name, description, daily_rate) VALUES
('Económico', 'Compacto ideal para ciudad, bajo consumo de gasolina y fácil de estacionar', 650.00),
('Sedán', 'Comodidad y espacio en cajuela para viajes de negocios o familia', 950.00),
('SUV', 'Camioneta amplia, mayor altura y potencia para carretera y aventura', 1350.00);

-- Agregamos los vehículos específicos solicitados: Nissan March, Kia K3 y Venue Hyundai
-- Los que no están disponibles llevan el estado EN_MANTENIMIENTO
INSERT INTO vehicles (category_id, brand, model, plate, model_year, features, status) VALUES
(1, 'Nissan', 'March', 'NMA-101-A', 2025, 'Transmisión Manual, Aire Acondicionado, 5 Pasajeros, Bluetooth', 'DISPONIBLE'),
(1, 'Nissan', 'March', 'NMA-102-B', 2024, 'Transmisión Automática, Aire Acondicionado, 5 Pasajeros', 'EN_MANTENIMIENTO'),
(2, 'Kia', 'K3', 'KIA-201-A', 2025, 'Automático, Pantalla 10", Cámara de Reversa, 5 Pasajeros', 'DISPONIBLE'),
(2, 'Kia', 'K3', 'KIA-202-B', 2025, 'Automático, Apple CarPlay / Android Auto, Aire Acondicionado', 'EN_MANTENIMIENTO'),
(3, 'Hyundai', 'Venue', 'HYU-301-A', 2025, 'Automática, Sensores de Estacionamiento, Cajuela Amplia, 5 Pasajeros', 'DISPONIBLE'),
(3, 'Hyundai', 'Venue', 'HYU-302-B', 2024, 'Automática, Control Crucero, Rines de Aluminio, 5 Pasajeros', 'EN_MANTENIMIENTO');

-- Agregamos clientes de prueba
INSERT INTO customers (full_name, address, birth_date, phone) VALUES
('Roberto Sánchez Pérez', 'Av. Paseo de la Reforma 222, CDMX', '1988-03-10', '5544332211'),
('Mariana Torres López', 'Calle Morelos 45, Toluca, Edo. de México', '1994-11-28', '7221987654'),
('Fernando Ruiz Castillo', 'Blvd. Palmas Hills 1, Huixquilucan, Edo. de México', '1985-07-19', '5566778899');

-- Agregamos una renta ya finalizada para que los reportes muestren historial desde el inicio
INSERT INTO rentals (customer_id, vehicle_id, employee_id, start_date, end_date, actual_return_date, total_amount, status, return_notes) VALUES
(1, 1, 1, CURRENT_DATE - INTERVAL '5 days', CURRENT_DATE - INTERVAL '2 days', CURRENT_DATE - INTERVAL '2 days', 1950.00, 'FINALIZADA', 'Entregado limpio y con tanque lleno');
