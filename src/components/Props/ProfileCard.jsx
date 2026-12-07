import PropTypes from 'prop-types';

export function ProfileCard({
  nombre,
  rol,
  descripcion,
  habilidades = [],
  destacado = false,
  onVerPerfil,
  children,
}) {
  const iniciales = nombre
    .trim()
    .split(/\s+/)
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <article
      className="card h-100 border-0 shadow-sm card-hover"
      style={{ borderTop: destacado ? '4px solid #ffc107' : undefined }}
    >
      <div className="card-body p-4 d-flex flex-column">
        {destacado && (
          <span className="badge text-bg-warning align-self-start mb-3">Perfil destacado</span>
        )}

        <div className="d-flex align-items-center gap-3 mb-3">
          <span className="avatar-circle" aria-hidden="true">
            {iniciales}
          </span>
          <div>
            <h2 className="h5 fw-bold mb-1">{nombre}</h2>
            <p className="text-primary fw-semibold mb-0">{rol}</p>
          </div>
        </div>

        <p className="text-secondary">{descripcion}</p>

        <ul className="list-inline mb-0" aria-label={`Habilidades de ${nombre}`}>
          {habilidades.map((habilidad) => (
            <li className="list-inline-item mb-1" key={habilidad}>
              <span className="badge text-bg-light border">{habilidad}</span>
            </li>
          ))}
        </ul>

        {children && <div className="mt-3">{children}</div>}

        {onVerPerfil && (
          <button
            type="button"
            className="btn btn-outline-primary w-100 mt-4"
            onClick={() => onVerPerfil(nombre)}
          >
            <i className="bi bi-person-check me-2" aria-hidden="true"></i>
            Seleccionar perfil
          </button>
        )}
      </div>
    </article>
  );
}

ProfileCard.propTypes = {
  nombre: PropTypes.string.isRequired,
  rol: PropTypes.string.isRequired,
  descripcion: PropTypes.string,
  habilidades: PropTypes.arrayOf(PropTypes.string),
  destacado: PropTypes.bool,
  onVerPerfil: PropTypes.func,
  children: PropTypes.node,
};
