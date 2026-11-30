import { productosData } from '../../../utils/api';

export function Products() {
  return (
    <section className="container py-5">
      <h1 className="fw-bold mb-4 text-center">Módulos y Características</h1>
      <div className="row g-4">
        {productosData.map((item) => (
          <div className="col-md-4" key={item.id}>
            <article className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <div className="fs-2 text-primary mb-3">
                  <i className={`bi ${item.icono}`} aria-hidden="true"></i>
                </div>
                <span className="badge bg-dark mb-2">{item.categoria}</span>
                <h2 className="h5 card-title fw-bold">{item.titulo}</h2>
                <p className="card-text text-dark">{item.descripcion}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}