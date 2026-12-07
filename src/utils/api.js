const API_PRODUCTOS = 'https://dummyjson.com/products?limit=12';

export async function fetchProductos({ signal } = {}) {
  const senal = signal
    ? AbortSignal.any([signal, AbortSignal.timeout(12000)])
    : AbortSignal.timeout(12000);

  try {
    const respuesta = await fetch(API_PRODUCTOS, {
      signal: senal,
      headers: { Accept: 'application/json' },
    });

    if (!respuesta.ok) {
      throw new Error(`La API respondió con el código HTTP ${respuesta.status}.`);
    }

    const datos = await respuesta.json();

    if (!datos || !Array.isArray(datos.products)) {
      throw new Error('La API devolvió una respuesta con un formato inesperado.');
    }

    return datos.products;
  } catch (error) {
    if (error.name === 'TimeoutError') {
      throw new Error('La API tardó demasiado en responder. Intenta de nuevo.');
    }

    throw error;
  }
}
