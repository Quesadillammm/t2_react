import PropTypes from 'prop-types';

const estadoClase = {
  Alive: 'text-bg-success',
  Dead: 'text-bg-danger',
  unknown: 'text-bg-secondary',
};

const estadoTexto = {
  Alive: 'Vivo',
  Dead: 'Muerto',
  unknown: 'Desconocido',
};

export function ProductCard({ producto }) {
  const { name, status, species, image, origin, location } = producto;
  const badge = estadoClase[status] ?? 'text-bg-secondary';

  return (
    <article className="card h-100 border-0 shadow-sm card-hover">
      <img
        src={image}
        alt={name}
        className="card-img-top"
        style={{ height: '240px', objectFit: 'cover' }}
        width="300"
        height="240"
        loading="lazy"
        onError={(evento) => {
          evento.currentTarget.onerror = null;
          evento.currentTarget.src = `${import.meta.env.BASE_URL}product-placeholder.svg`;
        }}
      />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <span className="badge text-bg-secondary text-capitalize">{species}</span>
          <span className={`badge ${badge}`}>{estadoTexto[status] ?? status}</span>
        </div>

        <h2 className="h5 card-title mb-2">{name}</h2>
        <p className="card-text text-secondary small mb-1">
          <strong>Origen:</strong> {origin?.name || 'Desconocido'}
        </p>
        <p className="card-text text-secondary small mb-0">
          <strong>Ubicación:</strong> {location?.name || 'Desconocida'}
        </p>
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  producto: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    status: PropTypes.string,
    species: PropTypes.string,
    image: PropTypes.string,
    origin: PropTypes.shape({ name: PropTypes.string }),
    location: PropTypes.shape({ name: PropTypes.string }),
  }).isRequired,
};
