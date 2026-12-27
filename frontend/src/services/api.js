
const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/+$/, '');

// GET: Obtener todos los rescates
export async function obtenerRescates() {
  const respuesta = await fetch(`${API_URL}/api/rescates`);

  if (!respuesta.ok) {
    throw new Error('No se pudieron obtener los rescates');
  }

  return respuesta.json();
}

// POST: Registrar un nuevo rescate
export async function crearRescate(datos) {
  const respuesta = await fetch(`${API_URL}/api/rescates`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(datos)
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.mensaje || 'Error al registrar el rescate'
    );
  }

  return resultado;
}

// PUT: Actualizar un rescate existente
export async function actualizarRescate(id, datos) {
  const respuesta = await fetch(`${API_URL}/api/rescates/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(datos)
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.mensaje || 'Error al actualizar el rescate'
    );
  }

  return resultado;
}

// DELETE: Eliminar un rescate
export async function eliminarRescate(id) {
  const respuesta = await fetch(`${API_URL}/api/rescates/${id}`, {
    method: 'DELETE'
  });

  if (!respuesta.ok) {
    let mensaje = 'Error al eliminar el rescate';

    try {
      const resultado = await respuesta.json();
      mensaje = resultado.mensaje || mensaje;
    } catch {
      // Conservar el mensaje predeterminado
    }

    throw new Error(mensaje);
  }

  if (respuesta.status === 204) {
    return null;
  }

  return respuesta.json();
}
