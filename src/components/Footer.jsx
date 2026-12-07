const anioActual = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container">
        <div className="row gy-3 align-items-center">
          <div className="col-md-8">
            <p className="mb-1 fw-semibold">
              Andrés Camilo Córdoba Ramírez — SENA ADSO (Ficha 3494620)
            </p>
            <p className="mb-0 small text-white-50">
              Desarrollado con React, Vite, Bootstrap 5 y PWA
            </p>
          </div>
          <div className="col-md-4 text-md-end">
            <a
              className="link-light small"
              href="https://github.com/Quesadillammm/t2_react"
              target="_blank"
              rel="noreferrer"
            >
              Repositorio en GitHub <i className="bi bi-github" aria-hidden="true"></i>
            </a>
            <p className="mb-0 small text-white-50 mt-1">© {anioActual}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
