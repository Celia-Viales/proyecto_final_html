USE rinformacion;
 
CREATE TABLE IF NOT EXISTS consultas (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100)  NOT NULL,
    correo      VARCHAR(150)  NOT NULL,
    tema        VARCHAR(100)  NOT NULL,
    mensaje     TEXT          NOT NULL,
    fecha       DATETIME      DEFAULT CURRENT_TIMESTAMP
);
 
CREATE TABLE IF NOT EXISTS contactos (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100)  NOT NULL,
    apellido    VARCHAR(100),
    correo      VARCHAR(150)  NOT NULL,
    asunto      VARCHAR(200)  NOT NULL,
    mensaje     TEXT          NOT NULL,
    fecha       DATETIME      DEFAULT CURRENT_TIMESTAMP
);

SELECT * FROM consultas;
SELECT * FROM contactos;
 