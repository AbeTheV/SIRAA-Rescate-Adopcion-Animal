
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

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(datos.fecha_hallazgo) ||
    Number.isNaN(Date.parse(datos.fecha_hallazgo)) ||
    new Date(datos.fecha_hallazgo).toISOString().slice(0, 10) !==
      datos.fecha_hallazgo
  ) {
    return "La fecha debe ser válida y tener formato AAAA-MM-DD.";
  }

  return null;
}

// GET: consultar todos los rescates
exports.obtenerTodos = (req, res) => {
  try {
    const rescates = Rescate.obtenerTodos();
    res.status(200).json(rescates);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al consultar rescates."
    });
  }
};

// GET: consultar rescate por ID
exports.obtenerPorId = (req, res) => {
  try {
    const rescate = Rescate.obtenerPorId(req.params.id);

    if (!rescate) {
      return res.status(404).json({
        mensaje: "Rescate no encontrado."
      });
    }

    res.status(200).json(rescate);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al consultar el rescate."
    });
  }
};

// POST: registrar rescate
exports.crear = (req, res) => {
  try {
    const datos = {
      ...req.body,
      estado: req.body.estado || "Reportado"
    };

    const errorValidacion = validarDatos(datos);

    if (errorValidacion) {
      return res.status(400).json({
        mensaje: errorValidacion
      });
    }

    const nuevoRescate = Rescate.crear(datos);

    res.status(201).json({
      mensaje: "Rescate registrado correctamente.",
      rescate: nuevoRescate
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al registrar el rescate."
    });
  }
};

// PUT: actualizar rescate
exports.actualizar = (req, res) => {
  try {
    const errorValidacion = validarDatos(req.body);

    if (errorValidacion) {
      return res.status(400).json({
        mensaje: errorValidacion
      });
    }

    const rescate = Rescate.actualizar(
      req.params.id,
      req.body
    );

    if (!rescate) {
      return res.status(404).json({
        mensaje: "Rescate no encontrado."
      });
    }

    res.status(200).json({
      mensaje: "Rescate actualizado correctamente.",
      rescate
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al actualizar el rescate."
    });
  }
};

// DELETE: eliminar rescate
exports.eliminar = (req, res) => {
  try {
    const eliminado = Rescate.eliminar(req.params.id);

    if (!eliminado) {
      return res.status(404).json({
        mensaje: "Rescate no encontrado."
      });
    }

    res.status(200).json({
      mensaje: "Rescate eliminado correctamente."
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al eliminar el rescate."
    });
  }
};
