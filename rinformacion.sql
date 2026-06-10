DROP DATABASE IF EXISTS rinformacion;
CREATE DATABASE IF NOT EXISTS rinformacion;
USE rinformacion;

CREATE TABLE IF NOT EXISTS usuarios (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  username        VARCHAR(50)  NOT NULL UNIQUE,
  email           VARCHAR(100) NOT NULL,
  password        VARCHAR(255) NOT NULL,
  fecha_registro  DATETIME DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO usuarios (username, email, password) VALUES 
('yaders', 'yaders@correo.com', 'hola123')
ON DUPLICATE KEY UPDATE username = username;
SELECT * FROM usuarios;

USE rinformacion;
ALTER TABLE usuarios MODIFY email VARCHAR(100) NULL DEFAULT NULL;

DELETE FROM usuarios WHERE id IN (2, 3);

