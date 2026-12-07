const articulos = [
  {
    id: 1,
    titulo: 'Optimización con Google Lighthouse',
    resumen:
      'El uso correcto de etiquetas semánticas HTML5, contraste adecuado, atributos ARIA y metadatos descriptivos permite mejorar Accesibilidad, Prácticas Recomendadas y SEO.',
    icono: 'bi-speedometer2',
    etiqueta: 'Rendimiento',
  },
  {
    id: 2,
    titulo: 'Props: comunicación entre componentes',
    resumen:
      'Las props son datos de solo lectura que viajan del componente padre al hijo. Con PropTypes documentamos el contrato y con callbacks permitimos que el hijo notifique al padre.',
    icono: 'bi-diagram-3',
    etiqueta: 'React',
  },
  {
    id: 3,
    titulo: 'PWA: una app instalable y offline',
    resumen:
      'Un manifest web define nombre, iconos y modo de visualización. El service worker precarga los archivos del build y aplica estrategias de caché para la API y las imágenes.',
    icono: 'bi-phone',
    etiqueta: 'PWA',
  },
];

export function Articles() {
  return (
    <section className="container py-5">
      <span className="badge text-bg-primary mb-2">Documentación</span>
      <h1 className="fw-bold mb-3">Artículos técnicos</h1>
      <p className="lead text-secondary mb-5">
        Notas breves sobre las decisiones técnicas aplicadas en el proyecto.
      </p>

      <div className="row g-4">
        {articulos.map(({ id, titulo, resumen, icono, etiqueta }) => (
          <div className="col-md-6 col-xl-4" key={id}>
            <article className="card h-100 border-0 shadow-sm card-hover">
              <div className="card-body p-4">
                <span className="feature-icon mb-3">
                  <i className={`bi ${icono}`} aria-hidden="true"></i>
                </span>
                <span className="badge text-bg-secondary mb-2">{etiqueta}</span>
                <h2 className="h5 fw-bold">{titulo}</h2>
                <p className="text-secondary mb-0">{resumen}</p>
              </div>
            </article>
          </div>
        ))}
      </div>

      <div className="alert alert-info mt-5 mb-0" role="note">
        <i className="bi bi-info-circle me-2" aria-hidden="true"></i>
        La aplicación usa <strong>HashRouter</strong> para que las rutas funcionen en GitHub
        Pages sin configurar reglas de reescritura en el servidor.
      </div>
    </section>
  );
}
