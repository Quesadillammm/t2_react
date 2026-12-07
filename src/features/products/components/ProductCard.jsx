import PropTypes from 'prop-types';

const formatoMoneda = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

export function ProductCard({ producto }) {
  const { title, description, price, category, rating, thumbnail, stock } = producto;
  const calificacion = Number(rating ?? 0);

  return (
    <article className="card h-100 border-0 shadow-sm card-hover">
      <img
        src={thumbnail}
        alt={title}
        className="card-img-top p-3"
        style={{ height: '200px', objectFit: 'contain' }}
        width="300"
        height="200"
        loading="lazy"
        onError={(evento) => {
          evento.currentTarget.onerror = null;
          evento.currentTarget.src = `${import.meta.env.BASE_URL}product-placeholder.svg`;
        }}
      />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <span className="badge text-bg-secondary text-capitalize">{category}</span>
          <span
            className="text-warning-emphasis fw-semibold"
            aria-label={`Calificación ${calificacion.toFixed(1)} de 5`}
          >
            <i className="bi bi-star-fill" aria-hidden="true"></i> {calificacion.toFixed(1)}
          </span>
        </div>

        <h2 className="h5 card-title">{title}</h2>
        <p className="card-text text-secondary small line-clamp-3">{description}</p>

        <div className="mt-auto d-flex justify-content-between align-items-center gap-2 pt-3">
          <span className="fs-5 fw-bold text-primary">{formatoMoneda.format(price)}</span>
          <span className={`badge ${stock > 0 ? 'text-bg-success' : 'text-bg-danger'}`}>
            {stock > 0 ? `${stock} disponibles` : 'Agotado'}
          </span>
        </div>
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  producto: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    price: PropTypes.number.isRequired,
    category: PropTypes.string,
    rating: PropTypes.number,
    thumbnail: PropTypes.string,
    stock: PropTypes.number,
  }).isRequired,
};
