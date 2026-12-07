import { useEffect, useState } from 'react';
import { fetchProductos } from '../../../utils/api';
import { ProductCard } from '../components/ProductCard';

export function Products() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();
    let activo = true;

    const cargarProductos = async () => {
      setCargando(true);
      setError('');

      try {
        const datos = await fetchProductos({ signal: controlador.signal });
        if (activo) {
          setProductos(datos);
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

    cargarProductos();

    return () => {
      activo = false;
      controlador.abort();
    };
  }, [intento]);

  const termino = busqueda.trim().toLowerCase();
  const productosFiltrados = termino
    ? productos.filter((producto) =>
        `${producto.title} ${producto.category} ${producto.brand ?? ''}`
          .toLowerCase()
          .includes(termino)
      )
    : productos;

  return (
    <section className="container py-5">
      <div className="row align-items-end g-3 mb-4">
        <div className="col-lg-8">
          <span className="badge text-bg-primary mb-2">Consumo de API</span>
          <h1 className="fw-bold mb-2">Catálogo de productos</h1>
          <p className="text-secondary mb-0">
            Datos obtenidos en tiempo real desde{' '}
            <a href="https://dummyjson.com/docs/products" target="_blank" rel="noreferrer">
              DummyJSON
            </a>{' '}
            con <code>fetch</code>, cancelación de peticiones y manejo de estados de carga y
            error.
          </p>
        </div>
        <div className="col-lg-4">
          <label htmlFor="buscar-producto" className="form-label fw-semibold">
            Buscar producto
          </label>
          <div className="input-group">
            <span className="input-group-text" id="buscar-addon">
              <i className="bi bi-search" aria-hidden="true"></i>
            </span>
            <input
              id="buscar-producto"
              type="search"
              className="form-control"
              placeholder="Nombre o categoría..."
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
          <p className="mt-3 mb-0 text-secondary">Cargando productos...</p>
        </div>
      )}

      {!cargando && error && (
        <div
          className="alert alert-danger d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
          role="alert"
        >
          <div>
            <strong>No se pudo cargar el catálogo.</strong>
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
            {productosFiltrados.length} de {productos.length} productos
          </p>

          {productosFiltrados.length === 0 ? (
            <div className="alert alert-info" role="status">
              No hay productos que coincidan con <strong>“{busqueda}”</strong>.
            </div>
          ) : (
            <div className="row g-4">
              {productosFiltrados.map((producto) => (
                <div className="col-sm-6 col-lg-4" key={producto.id}>
                  <ProductCard producto={producto} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
