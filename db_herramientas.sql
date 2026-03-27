-- =============================================
-- Sistema de Control de Préstamo de Herramientas
-- IU Digital de Antioquia - Proyecto Integrado I
-- Estudiante: Jhan Camilo Moreno Delgado
-- Docente: José Nelson Palacios
-- Fecha: 2026
-- =============================================

CREATE DATABASE IF NOT EXISTS db_herramientas;
USE db_herramientas;

-- Tabla herramientas
CREATE TABLE herramientas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  cantidad INT NOT NULL DEFAULT 1,
  estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla empleados
CREATE TABLE empleados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombres VARCHAR(100) NOT NULL,
  cedula VARCHAR(20) NOT NULL UNIQUE,
  cargo VARCHAR(100) NOT NULL,
  estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla prestamos
CREATE TABLE prestamos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  empleado_id INT NOT NULL,
  herramienta_id INT NOT NULL,
  fecha_prestamo TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  estado ENUM('prestado', 'devuelto') NOT NULL DEFAULT 'prestado',
  FOREIGN KEY (empleado_id) REFERENCES empleados(id),
  FOREIGN KEY (herramienta_id) REFERENCES herramientas(id)
);

-- Tabla devoluciones
CREATE TABLE devoluciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  prestamo_id INT NOT NULL UNIQUE,
  fecha_devolucion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  observaciones VARCHAR(255),
  FOREIGN KEY (prestamo_id) REFERENCES prestamos(id)
);

-- Datos iniciales herramientas
INSERT INTO herramientas (nombre, cantidad, estado) VALUES
('Martillo', 5, 'activo'),
('Destornillador plano', 10, 'activo'),
('Destornillador de estrella', 10, 'activo'),
('Llave inglesa', 4, 'activo'),
('Alicate', 6, 'activo'),
('Taladro', 3, 'activo'),
('Nivel', 4, 'activo'),
('Cinta métrica', 8, 'activo');

-- Datos iniciales empleados
INSERT INTO empleados (nombres, cedula, cargo, estado) VALUES
('Carlos Pérez', '1001234567', 'Técnico de Mantenimiento', 'activo'),
('Ana Gómez', '1007654321', 'Operario', 'activo'),
('Luis Martínez', '1009876543', 'Supervisor', 'activo');
