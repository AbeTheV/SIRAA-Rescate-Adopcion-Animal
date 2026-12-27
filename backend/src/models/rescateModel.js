
const { pool } = require('../config/database');

// GET: Obtener todos los rescates
async function obtenerTodos() {
  const resultado = await pool.query(
    'SELECT * FROM rescates ORDER BY id DESC'
  );

  return resultado.rows;
}

// GET: Obtener un rescate por ID
async function obtenerPorId(id) {
  const resultado = await pool.query(
    'SELECT * FROM rescates WHERE id = $1',
    [id]
  );

  return resultado.rows[0] || null;
}

// POST: Crear un nuevo rescate
async function crear(datos) {
  const consulta = `
    INSERT INTO rescates (
      nombre,
      especie,
      ubicacion,
      fecha_hallazgo,
      urgencia,
      descripcion,
      estado
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `;

  const valores = [
    datos.nombre,
    datos.especie,
    datos.ubicacion,
    datos.fecha_hallazgo,
    datos.urgencia,
    datos.descripcion || '',
    datos.estado || 'Reportado'
  ];

  const resultado = await pool.query(consulta, valores);

  return resultado.rows[0];
}

// PUT: Actualizar un rescate existente
async function actualizar(id, datos) {
  const consulta = `
    UPDATE rescates
    SET nombre = $1,
        especie = $2,
        ubicacion = $3,
        fecha_hallazgo = $4,
        urgencia = $5,
        descripcion = $6,
        estado = $7
    WHERE id = $8
    RETURNING *
  `;

  const valores = [
    datos.nombre,
    datos.especie,
    datos.ubicacion,
    datos.fecha_hallazgo,
    datos.urgencia,
    datos.descripcion || '',
    datos.estado,
    id
  ];

  const resultado = await pool.query(consulta, valores);

  return resultado.rows[0] || null;
}

// DELETE: Eliminar un rescate
async function eliminar(id) {
  const resultado = await pool.query(
    'DELETE FROM rescates WHERE id = $1',
    [id]
  );

  return resultado.rowCount > 0;
}

// Exportar funciones
module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  eliminar
};
