import { Link, NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm" aria-label="Navegación principal">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            <i className="bi bi-layers-fill me-2" aria-hidden="true"></i>
            React Project
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Alternar menú de navegación"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">Inicio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/articles">Artículos</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/products">Productos</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}