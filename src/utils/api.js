const API_PERSONAJES = 'https://rickandmortyapi.com/api/character';

export async function fetchPersonajes({ signal } = {}) {
  const senal = signal
    ? AbortSignal.any([signal, AbortSignal.timeout(12000)])
    : AbortSignal.timeout(12000);

  try {
    const respuesta = await fetch(API_PERSONAJES, {
      signal: senal,
      headers: { Accept: 'application/json' },
    });

    if (!respuesta.ok) {
      throw new Error(`La API respondió con el código HTTP ${respuesta.status}.`);
    }

    const datos = await respuesta.json();

    if (!datos || !Array.isArray(datos.results)) {
      throw new Error('La API devolvió una respuesta con un formato inesperado.');
    }

    return datos.results;
  } catch (error) {
    if (error.name === 'TimeoutError') {
      throw new Error('La API tardó demasiado en responder. Intenta de nuevo.');
    }

    throw error;
  }
}

// Alias para compatibilidad con importaciones existentes.
export const fetchProductos = fetchPersonajes;
