
const db = require("../config/database");

// Obtener todos los rescates
function obtenerTodos() {
  return db.prepare(
    "SELECT * FROM rescates ORDER BY id DESC"
  ).all();
}

// Obtener un rescate por ID
function obtenerPorId(id) {
  return db.prepare(
    "SELECT * FROM rescates WHERE id = ?"
  ).get(id);
}

// Crear un nuevo rescate
function crear(datos) {
  const consulta = db.prepare(`
    INSERT INTO rescates (
      nombre,
      especie,
      ubicacion,
      fecha_hallazgo,
      urgencia,
      descripcion,
      estado
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const resultado = consulta.run(
    datos.nombre,
    datos.especie,
    datos.ubicacion,
    datos.fecha_hallazgo,
    datos.urgencia,
    datos.descripcion,
    datos.estado || "Reportado"
  );

  return obtenerPorId(resultado.lastInsertRowid);
}

// Actualizar un rescate existente
function actualizar(id, datos) {
  const consulta = db.prepare(`
    UPDATE rescates
    SET nombre = ?,
        especie = ?,
        ubicacion = ?,
        fecha_hallazgo = ?,
        urgencia = ?,
        descripcion = ?,
        estado = ?
    WHERE id = ?
  `);

  const resultado = consulta.run(
    datos.nombre,
    datos.especie,
    datos.ubicacion,
    datos.fecha_hallazgo,
    datos.urgencia,
    datos.descripcion,
    datos.estado,
    id
  );

  if (resultado.changes === 0) {
    return null;
  }

  return obtenerPorId(id);
}

// Eliminar un rescate
function eliminar(id) {
  const consulta = db.prepare(
    "DELETE FROM rescates WHERE id = ?"
  );

  const resultado = consulta.run(id);

  return resultado.changes > 0;
}

// Exportar funciones
module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  eliminar
};
