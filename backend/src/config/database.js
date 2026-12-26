
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Carpeta donde se almacenará la base de datos
const dataDirectory = path.join(__dirname, "../../data");

fs.mkdirSync(dataDirectory, { recursive: true });

// Archivo SQLite del sistema SIRAA
const databasePath = path.join(dataDirectory, "siraa.db");

// Abrir o crear la base de datos
const db = new Database(databasePath);

// Activar integridad referencial
db.pragma("foreign_keys = ON");

// Crear tabla de rescates
db.exec(`
  CREATE TABLE IF NOT EXISTS rescates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    especie TEXT NOT NULL,
    ubicacion TEXT NOT NULL,
    fecha_hallazgo TEXT NOT NULL,
    urgencia TEXT NOT NULL
      CHECK (urgencia IN ('Alta', 'Media', 'Baja')),
    descripcion TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'Reportado',
    fecha_registro TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

console.log("Base de datos SIRAA inicializada correctamente.");

module.exports = db;
