
require('dotenv').config();

const app = require('./app');
const { pool, inicializarBaseDatos } = require('./config/database');

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  try {
    // Verificar la conexión con PostgreSQL
    await pool.query('SELECT 1');

    console.log('Conexión con PostgreSQL establecida.');

    // Crear la tabla de rescates si no existe
    await inicializarBaseDatos();

    // Iniciar servidor accesible desde Render
    app.listen(PORT, '0.0.0.0', () => {
      console.log('=================================');
      console.log('   SERVIDOR SIRAA INICIADO');
      console.log('=================================');
      console.log(`Puerto: ${PORT}`);
      console.log(`API: /api/rescates`);
      console.log('Base de datos: PostgreSQL - Neon');
      console.log('=================================');
    });

  } catch (error) {
    console.error('Error al iniciar SIRAA:', error.message);
    process.exit(1);
  }
}

iniciarServidor();
