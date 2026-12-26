
const express = require("express");
const cors = require("cors");

const rescateRoutes = require("./routes/rescateRoutes");

const app = express();

// Permitir solicitudes desde el frontend
app.use(cors());

// Interpretar solicitudes en formato JSON
app.use(express.json());

// Ruta principal para verificar la API
app.get("/", (req, res) => {
    res.json({
        mensaje: "Bienvenido a la API REST de SIRAA",
        sistema: "Sistema Integral de Rescate y Adopción Animal",
        estado: "Servidor funcionando correctamente"
    });
});

// Rutas para gestionar los rescates
app.use("/api/rescates", rescateRoutes);

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        error: "La ruta solicitada no existe"
    });
});

module.exports = app;
