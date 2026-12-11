import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const enlaces = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/articles', label: 'Artículos' },
  { to: '/products', label: 'Personajes' },
  { to: '/props', label: 'Props' },
  { to: '/contact', label: 'Contacto' },
  { to: '/login', label: 'Iniciar sesión' },
];

export function Header() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header>
      <nav
        className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm"
        aria-label="Navegación principal"
      >
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/" onClick={() => setAbierto(false)}>
            <i className="bi bi-layers-fill me-2" aria-hidden="true"></i>
            React Project
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setAbierto((valor) => !valor)}
            aria-controls="navbarNav"
            aria-expanded={abierto}
            aria-label={abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse${abierto ? ' show' : ''}`} id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {enlaces.map(({ to, label, end }) => (
                <li className="nav-item" key={to}>
                  <NavLink
                    end={end}
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    to={to}
                    onClick={() => setAbierto(false)}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
