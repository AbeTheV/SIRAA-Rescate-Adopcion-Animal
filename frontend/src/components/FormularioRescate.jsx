
import { useState } from 'react';
import { crearRescate } from '../services/api';

function FormularioRescate() {
  const [datos, setDatos] = useState({
    nombre: '',
    especie: '',
    ubicacion: '',
    fecha_hallazgo: '',
    urgencia: 'Media',
    estado: 'Rescatado',
    descripcion: ''
  });

  const [mensaje, setMensaje] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    setDatos((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  async function enviarFormulario(evento) {
    evento.preventDefault();
    setMensaje('');
    setError('');
    setGuardando(true);

    try {
      await crearRescate(datos);

      setMensaje('Rescate registrado correctamente.');

      setDatos({
        nombre: '',
        especie: '',
        ubicacion: '',
        fecha_hallazgo: '',
        urgencia: 'Media',
        estado: 'Rescatado',
        descripcion: ''
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="panel">
      <h2>Registrar un nuevo rescate</h2>
      <p>Complete la información del animal rescatado.</p>

      <form onSubmit={enviarFormulario} className="rescue-form">
        <label htmlFor="nombre">Nombre del animal</label>
        <input
          id="nombre"
          name="nombre"
          value={datos.nombre}
          onChange={cambiarCampo}
          required
        />

        <label htmlFor="especie">Especie</label>
        <select
          id="especie"
          name="especie"
          value={datos.especie}
          onChange={cambiarCampo}
          required
        >
          <option value="">Seleccione una especie</option>
          <option value="Perro">Perro</option>
          <option value="Gato">Gato</option>
          <option value="Ave">Ave</option>
          <option value="Otro">Otro</option>
        </select>

        <label htmlFor="ubicacion">Ubicación</label>
        <input
          id="ubicacion"
          name="ubicacion"
          value={datos.ubicacion}
          onChange={cambiarCampo}
          required
        />

        <label htmlFor="fecha_hallazgo">Fecha del hallazgo</label>
        <input
          id="fecha_hallazgo"
          type="date"
          name="fecha_hallazgo"
          value={datos.fecha_hallazgo}
          onChange={cambiarCampo}
          required
        />

        <label htmlFor="urgencia">Urgencia</label>
        <select
          id="urgencia"
          name="urgencia"
          value={datos.urgencia}
          onChange={cambiarCampo}
        >
          <option value="Alta">Alta</option>
          <option value="Media">Media</option>
          <option value="Baja">Baja</option>
        </select>

        <label htmlFor="estado">Estado</label>
        <select
          id="estado"
          name="estado"
          value={datos.estado}
          onChange={cambiarCampo}
        >
          <option value="Rescatado">Rescatado</option>
          <option value="En observación">En observación</option>
          <option value="En tratamiento">En tratamiento</option>
          <option value="En evaluación para adopción">
            En evaluación para adopción
          </option>
        </select>

        <label htmlFor="descripcion">Descripción del caso</label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={datos.descripcion}
          onChange={cambiarCampo}
          rows="4"
        />

        <button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Registrar rescate'}
        </button>
      </form>

      {mensaje && <p role="status" className="success-message">{mensaje}</p>}
      {error && <p role="alert" className="error-message">{error}</p>}
    </section>
  );
}

export default FormularioRescate;
