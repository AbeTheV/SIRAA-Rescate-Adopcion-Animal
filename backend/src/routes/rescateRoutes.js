
const express = require("express");
const router = express.Router();

const rescateController = require("../controllers/rescateController");

// GET: obtener todos los rescates
router.get("/", rescateController.obtenerTodos);

// GET: obtener un rescate por su ID
router.get("/:id", rescateController.obtenerPorId);

// POST: registrar un nuevo rescate
router.post("/", rescateController.crear);

// PUT: actualizar un rescate existente
router.put("/:id", rescateController.actualizar);

// DELETE: eliminar un rescate
router.delete("/:id", rescateController.eliminar);

module.exports = router;
