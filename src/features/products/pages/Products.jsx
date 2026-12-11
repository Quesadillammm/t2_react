import { useEffect, useState } from 'react';
import { fetchPersonajes } from '../../../utils/api';
import { ProductCard } from '../components/ProductCard';

export function Products() {
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();
    let activo = true;

    const cargarPersonajes = async () => {
      setCargando(true);
      setError('');

      try {
        const datos = await fetchPersonajes({ signal: controlador.signal });
        if (activo) {
          setPersonajes(datos);
        }
      } catch (err) {
        if (activo && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    cargarPersonajes();

    return () => {
      activo = false;
      controlador.abort();
    };
  }, [intento]);

  const termino = busqueda.trim().toLowerCase();
  const personajesFiltrados = termino
    ? personajes.filter((p) =>
        `${p.name} ${p.species} ${p.status} ${p.origin?.name ?? ''}`
          .toLowerCase()
          .includes(termino)
      )
    : personajes;

  return (
    <section className="container py-5">
      <div className="row align-items-end g-3 mb-4">
        <div className="col-lg-8">
          <span className="badge text-bg-primary mb-2">Consumo de API</span>
          <h1 className="fw-bold mb-2">Personajes de Rick and Morty</h1>
          <p className="text-secondary mb-0">
            Datos obtenidos en tiempo real desde{' '}
            <a href="https://rickandmortyapi.com/" target="_blank" rel="noreferrer">
              The Rick and Morty API
            </a>{' '}
            con <code>fetch</code>, cancelación de peticiones y manejo de estados de carga y
            error.
          </p>
        </div>
        <div className="col-lg-4">
          <label htmlFor="buscar-personaje" className="form-label fw-semibold">
            Buscar personaje
          </label>
          <div className="input-group">
            <span className="input-group-text" id="buscar-addon">
              <i className="bi bi-search" aria-hidden="true"></i>
            </span>
            <input
              id="buscar-personaje"
              type="search"
              className="form-control"
              placeholder="Nombre, especie o estado..."
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              aria-describedby="buscar-addon"
            />
          </div>
        </div>
      </div>

      {cargando && (
        <div className="text-center py-5" role="status" aria-live="polite">
          <div className="spinner-border text-primary" aria-hidden="true"></div>
          <p className="mt-3 mb-0 text-secondary">Cargando personajes...</p>
        </div>
      )}

      {!cargando && error && (
        <div
          className="alert alert-danger d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
          role="alert"
        >
          <div>
            <strong>No se pudo cargar la lista.</strong>
            <br />
            {error}
          </div>
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={() => setIntento((valor) => valor + 1)}
          >
            <i className="bi bi-arrow-clockwise me-1" aria-hidden="true"></i>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && (
        <>
          <p className="text-secondary small mb-3" aria-live="polite">
            {personajesFiltrados.length} de {personajes.length} personajes
          </p>

          {personajesFiltrados.length === 0 ? (
            <div className="alert alert-info" role="status">
              No hay personajes que coincidan con <strong>"{busqueda}"</strong>.
            </div>
          ) : (
            <div className="row g-4">
              {personajesFiltrados.map((personaje) => (
                <div className="col-sm-6 col-lg-4" key={personaje.id}>
                  <ProductCard producto={personaje} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
