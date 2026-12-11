import { Link } from 'react-router-dom';
import { InstallPwaButton } from '../../../components/InstallPwaButton';

const caracteristicas = [
  {
    to: '/props',
    icono: 'bi-diagram-3',
    titulo: 'Ejercicio de props',
    descripcion:
      'Comunicación padre → hijo con props, valores por defecto y composición de componentes.',
  },
  {
    to: '/contact',
    icono: 'bi-ui-checks',
    titulo: 'Formularios controlados',
    descripcion:
      'Validación en tiempo real, mensajes accesibles y formularios de contacto, login, registro y recuperación.',
  },
  {
    to: '/products',
    icono: 'bi-cloud-arrow-down',
    titulo: 'Consumo de API',
    descripcion:
      'fetch a la API de Rick and Morty con AbortController, estados de carga, error y reintento.',
  },
  {
    to: '/articles',
    icono: 'bi-phone',
    titulo: 'PWA y offline',
    descripcion:
      'Manifest, service worker, instalación en el dispositivo y caché de la API.',
  },
];

export function Init() {
  return (
    <>
      <section className="hero border-bottom">
        <div className="container py-5">
          <div className="row align-items-center g-5 py-lg-4">
            <div className="col-lg-7">
              <span className="badge text-bg-primary mb-3">SENA ADSO · Ficha 3494620</span>
              <h1 className="display-5 fw-bold mb-3">
                Proyecto React: props, formularios, API y PWA
              </h1>
              <p className="lead text-secondary mb-4">
                Aplicación modular construida con Vite, React Router y Bootstrap 5. Incluye
                ejemplos funcionales de comunicación entre componentes, formularios validados,
                consumo de la API de Rick and Morty y funcionamiento offline.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/products" className="btn btn-primary btn-lg px-4">
                  Ver personajes
                </Link>
                <Link to="/login" className="btn btn-outline-dark btn-lg px-4">
                  Iniciar sesión
                </Link>
                <InstallPwaButton />
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h2 className="h5 fw-bold mb-3">Incluido en este proyecto</h2>
                  <ul className="list-unstyled mb-0">
                    {[
                      'Rutas con React Router (HashRouter)',
                      'Props y composición de componentes',
                      'Formularios: contacto, login, registro y recuperación',
                      'API de Rick and Morty con manejo de errores',
                      'PWA instalable con soporte offline',
                      'Diseño responsivo y accesible',
                    ].map((item) => (
                      <li className="d-flex gap-2 mb-2" key={item}>
                        <i className="bi bi-check-circle-fill text-success" aria-hidden="true"></i>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5" aria-labelledby="titulo-caracteristicas">
        <div className="text-center mb-5">
          <h2 id="titulo-caracteristicas" className="fw-bold">
            Recorre las funcionalidades
          </h2>
          <p className="text-secondary mb-0">
            Cada sección resuelve uno de los ejercicios propuestos en la unidad de React.
          </p>
        </div>
        <div className="row g-4">
          {caracteristicas.map(({ to, icono, titulo, descripcion }) => (
            <div className="col-md-6 col-xl-3" key={to}>
              <Link to={to} className="text-decoration-none text-reset">
                <article className="card h-100 border-0 shadow-sm card-hover">
                  <div className="card-body p-4">
                    <span className="feature-icon mb-3">
                      <i className={`bi ${icono}`} aria-hidden="true"></i>
                    </span>
                    <h3 className="h5 fw-bold">{titulo}</h3>
                    <p className="text-secondary mb-0">{descripcion}</p>
                  </div>
                </article>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
