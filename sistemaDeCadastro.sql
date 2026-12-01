DROP DATABASE cadastroDeUsuarios;
CREATE DATABASE cadastroDeUsuarios;
USE cadastroDeUsuarios;
CREATE TABLE usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL
);
