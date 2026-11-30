import { Link } from 'react-router-dom';

export function Init() {
  return (
    <section className="py-5 text-center container">
      <div className="row py-lg-4">
        <div className="col-lg-8 col-md-10 mx-auto">
          <h1 className="fw-bold display-5 mb-3">Arquitectura Modular en React</h1>
          <p className="lead text-dark mb-4">
            Aplicación web desarrollada con Vite, React Router y Bootstrap 5, siguiendo buenas prácticas de accesibilidad, rendimiento y SEO.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/products" className="btn btn-primary btn-lg px-4">
              Ver Productos
            </Link>
            <Link to="/articles" className="btn btn-outline-dark btn-lg px-4">
              Explorar Artículos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}