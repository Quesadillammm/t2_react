import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="container py-5 text-center">
      <p className="display-1 fw-bold text-primary mb-0">404</p>
      <h1 className="fw-bold mb-3">Página no encontrada</h1>
      <p className="lead text-secondary mb-4">
        La ruta que intentaste abrir no existe o cambió de ubicación.
      </p>
      <Link to="/" className="btn btn-primary btn-lg px-4">
        <i className="bi bi-house-door me-2" aria-hidden="true"></i>
        Volver al inicio
      </Link>
    </section>
  );
}
