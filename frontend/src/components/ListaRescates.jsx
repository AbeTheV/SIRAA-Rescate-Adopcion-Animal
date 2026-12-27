
import { useEffect, useState } from 'react';
import {
  obtenerRescates,
  actualizarRescate,
  eliminarRescate
} from '../services/api';

function ListaRescates() {
  const [rescates, setRescates] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [editando, setEditando] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);

  function normalizarFecha(fecha) {
    return typeof fecha === 'string'
      ? fecha.slice(0, 10)
      : '';
  }

  async function cargarDatos() {
    try {
      setCargando(true);
      setError('');
      const datos = await obtenerRescates();
      setRescates(datos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  function handleEditar(rescate) {
    setError('');
    setMensaje('');

    setEditando({
      ...rescate,
      fecha_hallazgo: normalizarFecha(rescate.fecha_hallazgo)
    });
  }

  function handleCancelar() {
    setEditando(null);
    setError('');
  }

  function handleCambio(evento) {
    const { name, value } = evento.target;

    setEditando((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  async function handleGuardar(evento) {
    evento.preventDefault();

    if (!editando || guardando) return;

    try {
      setGuardando(true);
      setError('');
      setMensaje('');

      await actualizarRescate(editando.id, {
        nombre: editando.nombre.trim(),
        especie: editando.especie,
        ubicacion: editando.ubicacion.trim(),
        fecha_hallazgo: normalizarFecha(editando.fecha_hallazgo),
        urgencia: editando.urgencia,
        estado: editando.estado,
        descripcion: (editando.descripcion || '').trim()
      });

      setEditando(null);
      setMensaje('Rescate actualizado correctamente.');
      await cargarDatos();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  async function handleEliminar(id) {
    const confirmado = window.confirm(
      '¿Está seguro de que desea eliminar este rescate?'
    );

    if (!confirmado) return;

    try {
      setEliminandoId(id);
      setError('');
      setMensaje('');

      await eliminarRescate(id);

      if (editando?.id === id) {
        setEditando(null);
      }

      setMensaje('Rescate eliminado correctamente.');
      await cargarDatos();
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminandoId(null);
    }
  }

  return (
    <section className="panel">
      <h2>Listado de rescates</h2>
      <p>Información registrada en la base de datos SIRAA.</p>

      {mensaje && (
        <p className="mensaje-exito" role="status">
          {mensaje}
        </p>
      )}

      {error && (
        <p className="mensaje-error" role="alert">
          {error}
        </p>
      )}

      {cargando && <p>Cargando rescates...</p>}

      {!cargando && !error && rescates.length === 0 && (
        <p>No existen rescates registrados actualmente.</p>
      )}

      {!cargando && rescates.length > 0 && (
        <div className="table-responsive">
          <table className="rescue-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Animal</th>
                <th>Especie</th>
                <th>Ubicación</th>
                <th>Urgencia</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {rescates.map((rescate) => (
                <tr key={rescate.id}>
                  <td>{rescate.id}</td>
                  <td>{rescate.nombre}</td>
                  <td>{rescate.especie}</td>
                  <td>{rescate.ubicacion}</td>
                  <td>{rescate.urgencia}</td>
                  <td>{rescate.estado}</td>

                  <td>
                    <div className="acciones-rescate">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => handleEditar(rescate)}
                        disabled={
                          eliminandoId !== null || guardando
                        }
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleEliminar(rescate.id)}
                        disabled={
                          eliminandoId !== null || guardando
                        }
                      >
                        {eliminandoId === rescate.id
                          ? 'Eliminando...'
                          : 'Eliminar'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editando && (
        <form
          className="form-edicion"
          onSubmit={handleGuardar}
        >
          <h3>Editar rescate #{editando.id}</h3>

          <div className="edicion-grid">

            <div className="campo-edicion">
              <label htmlFor="editar-nombre">
                Nombre del animal
              </label>
              <input
                id="editar-nombre"
                name="nombre"
                value={editando.nombre || ''}
                onChange={handleCambio}
                required
              />
            </div>

            <div className="campo-edicion">
              <label htmlFor="editar-especie">Especie</label>
              <select
                id="editar-especie"
                name="especie"
                value={editando.especie || ''}
                onChange={handleCambio}
                required
              >
                <option value="Perro">Perro</option>
                <option value="Gato">Gato</option>
                <option value="Ave">Ave</option>
                <option value="Fauna silvestre">
                  Fauna silvestre
                </option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div className="campo-edicion">
              <label htmlFor="editar-ubicacion">
                Ubicación
              </label>
              <input
                id="editar-ubicacion"
                name="ubicacion"
                value={editando.ubicacion || ''}
                onChange={handleCambio}
                required
              />
            </div>

            <div className="campo-edicion">
              <label htmlFor="editar-fecha">
                Fecha del hallazgo
              </label>
              <input
                id="editar-fecha"
                type="date"
                name="fecha_hallazgo"
                value={editando.fecha_hallazgo || ''}
                onChange={handleCambio}
                required
              />
            </div>

            <div className="campo-edicion">
              <label htmlFor="editar-urgencia">
                Urgencia
              </label>
              <select
                id="editar-urgencia"
                name="urgencia"
                value={editando.urgencia || 'Media'}
                onChange={handleCambio}
              >
                <option value="Alta">Alta</option>
                <option value="Media">Media</option>
                <option value="Baja">Baja</option>
              </select>
            </div>

            <div className="campo-edicion">
              <label htmlFor="editar-estado">Estado</label>
              <select
                id="editar-estado"
                name="estado"
                value={editando.estado || 'Rescatado'}
                onChange={handleCambio}
              >
                <option value="Rescatado">Rescatado</option>
                <option value="En observación">
                  En observación
                </option>
                <option value="En tratamiento">
                  En tratamiento
                </option>
                <option value="En evaluación para adopción">
                  En evaluación para adopción
                </option>
                <option value="Adoptado">Adoptado</option>
              </select>
            </div>

            <div className="campo-edicion campo-completo">
              <label htmlFor="editar-descripcion">
                Descripción
              </label>
              <textarea
                id="editar-descripcion"
                name="descripcion"
                value={editando.descripcion || ''}
                onChange={handleCambio}
                rows="4"
                required
              />
            </div>

          </div>

          <div className="acciones-rescate">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={guardando}
            >
              {guardando ? 'Guardando...' : 'Guardar cambios'}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancelar}
              disabled={guardando}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

export default ListaRescates;
