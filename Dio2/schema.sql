CREATE DATABASE IF NOT EXISTS lv9_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lv9_db;

CREATE TABLE IF NOT EXISTS artikli (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kolicina INT NOT NULL DEFAULT 0 CHECK (kolicina >= 0)
);

INSERT INTO artikli (naziv, kolicina) VALUES
  ('Sveska A4', 15),
  ('Hemijska olovka', 30),
  ('USB stik 64GB', 5),
  ('HDMI kabl', 0);

CREATE TABLE IF NOT EXISTS prijave (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(120) NOT NULL,
  kontakt VARCHAR(120) NOT NULL,
  internaNapomena TEXT NOT NULL
);

INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
  ('Prijava #1 - Radionica', 'amina@example.com', 'Prioritet: VIP učesnik'),
  ('Prijava #2 - Seminar', 'tarik@example.com', 'Potrebno provjeriti uplatu'),
  ('Prijava #3 - Hackathon', 'sara@example.com', 'Interna napomena: tim bez mentora');

CREATE TABLE IF NOT EXISTS stavka (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kategorija VARCHAR(60) NOT NULL,
  kolicina INT NOT NULL DEFAULT 0
);

INSERT INTO stavka (naziv, kategorija, kolicina) VALUES
  ('Monitor 24"', 'Hardver', 4),
  ('Mehanička tastatura', 'Hardver', 7),
  ('Miš', 'Hardver', 10),
  ('VS Code licenca', 'Softver', 20),
  ('JetBrains paket', 'Softver', 5),
  ('GitHub Pro', 'Softver', 12);
