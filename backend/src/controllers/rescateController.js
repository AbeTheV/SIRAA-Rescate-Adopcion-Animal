
const Rescate = require("../models/rescateModel");

// Validar los datos recibidos
function validarDatos(datos) {
  const campos = [
    "nombre",
    "especie",
    "ubicacion",
    "fecha_hallazgo",
    "urgencia",
    "descripcion",
    "estado"
  ];

  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    return "Debe proporcionar los datos del rescate.";
  }

  for (const campo of campos) {
    if (
      typeof datos[campo] !== "string" ||
      datos[campo].trim() === ""
    ) {
      return `El campo ${campo} es obligatorio.`;
    }
  }

  if (!["Alta", "Media", "Baja"].includes(datos.urgencia)) {
    return "La urgencia debe ser Alta, Media o Baja.";
  }

  const fecha = datos.fecha_hallazgo;

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
    Number.isNaN(Date.parse(fecha)) ||
    new Date(fecha).toISOString().slice(0, 10) !== fecha
  ) {
    return "La fecha debe ser válida y tener formato AAAA-MM-DD.";
  }

  return null;
}

// Validar el identificador del rescate
function validarId(id) {
  return /^[1-9]\d*$/.test(String(id)) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) <= 2147483647;
}

// GET: consultar todos los rescates
exports.obtenerTodos = async (req, res) => {
  try {
    const rescates = await Rescate.obtenerTodos();

    return res.status(200).json(rescates);
  } catch (error) {
    console.error("Error al consultar rescates:", error.message);

    return res.status(500).json({
      mensaje: "Error al consultar rescates."
    });
  }
};

// GET: consultar un rescate por ID
exports.obtenerPorId = async (req, res) => {
  try {
    if (!validarId(req.params.id)) {
      return res.status(400).json({
        mensaje: "El ID del rescate no es válido."
      });
    }

    const rescate = await Rescate.obtenerPorId(req.params.id);

    if (!rescate) {
      return res.status(404).json({
        mensaje: "Rescate no encontrado."
      });
    }

    return res.status(200).json(rescate);
  } catch (error) {
    console.error("Error al consultar el rescate:", error.message);

    return res.status(500).json({
      mensaje: "Error al consultar el rescate."
    });
  }
};

// POST: registrar un nuevo rescate
exports.crear = async (req, res) => {
  try {
    const datos = {
      ...req.body,
      estado: req.body?.estado || "Reportado"
    };

    const errorValidacion = validarDatos(datos);

    if (errorValidacion) {
      return res.status(400).json({
        mensaje: errorValidacion
      });
    }

    const nuevoRescate = await Rescate.crear(datos);

    return res.status(201).json({
      mensaje: "Rescate registrado correctamente.",
      rescate: nuevoRescate
    });
  } catch (error) {
    console.error("Error al registrar el rescate:", error.message);

    return res.status(500).json({
      mensaje: "Error al registrar el rescate."
    });
  }
};

// PUT: actualizar un rescate existente
exports.actualizar = async (req, res) => {
  try {
    if (!validarId(req.params.id)) {
      return res.status(400).json({
        mensaje: "El ID del rescate no es válido."
      });
    }

    const errorValidacion = validarDatos(req.body);

    if (errorValidacion) {
      return res.status(400).json({
        mensaje: errorValidacion
      });
    }

    const rescate = await Rescate.actualizar(
      req.params.id,
      req.body
    );

    if (!rescate) {
      return res.status(404).json({
        mensaje: "Rescate no encontrado."
      });
    }

    return res.status(200).json({
      mensaje: "Rescate actualizado correctamente.",
      rescate
    });
  } catch (error) {
    console.error("Error al actualizar el rescate:", error.message);

    return res.status(500).json({
      mensaje: "Error al actualizar el rescate."
    });
  }
};

// DELETE: eliminar un rescate
exports.eliminar = async (req, res) => {
  try {
    if (!validarId(req.params.id)) {
      return res.status(400).json({
        mensaje: "El ID del rescate no es válido."
      });
    }

    const eliminado = await Rescate.eliminar(req.params.id);

    if (!eliminado) {
      return res.status(404).json({
        mensaje: "Rescate no encontrado."
      });
    }

    return res.status(200).json({
      mensaje: "Rescate eliminado correctamente."
    });
  } catch (error) {
    console.error("Error al eliminar el rescate:", error.message);

    return res.status(500).json({
      mensaje: "Error al eliminar el rescate."
    });
  }
};
