CREATE DATABASE IF NOT EXISTS guttmann_db;
USE guttmann_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    correo VARCHAR(100) NOT NULL UNIQUE,
    contrasena VARCHAR(255) NOT NULL,
    categorias VARCHAR(255) DEFAULT '[]',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    usuario_empresa VARCHAR(50) NOT NULL UNIQUE,
    correo VARCHAR(100) NOT NULL UNIQUE,
    contrasena VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP


);

CREATE TABLE IF NOT EXISTS games (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    categoria VARCHAR(100),
    archivo_url VARCHAR(255),
    juego_ruta VARCHAR(255),
    empresa_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (empresa_id) REFERENCES companies(id)
);

-- Insert a default admin for CRM
-- Credenciales: admin@guttmann.com / admin123
INSERT INTO companies (nombre, apellidos, usuario_empresa, correo, contrasena) 
VALUES ('Administrador', 'Guttmann', 'admin', 'admin@guttmann.com', '$2y$10$Hh/bC.J9L3OqM1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d');

