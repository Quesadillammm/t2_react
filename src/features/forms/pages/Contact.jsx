import { ContactForm } from '../components/ContactForm';

export function Contact() {
  return (
    <section className="container py-5">
      <div className="row g-5">
        <div className="col-lg-5">
          <span className="badge text-bg-primary mb-2">Formulario controlado</span>
          <h1 className="fw-bold mb-3">Hablemos de tu proyecto</h1>
          <p className="lead text-secondary">
            Este formulario demuestra el manejo de estado con <code>useState</code>, validación
            personalizada y mensajes de error accesibles.
          </p>

          <div className="card border-0 shadow-sm mt-4">
            <div className="card-body p-4">
              <h2 className="h6 fw-bold text-uppercase text-secondary mb-3">
                Validaciones incluidas
              </h2>
              <ul className="mb-0">
                <li className="mb-2">Nombre obligatorio de mínimo 3 caracteres.</li>
                <li className="mb-2">Correo con formato válido.</li>
                <li className="mb-2">Asunto seleccionado de una lista.</li>
                <li className="mb-2">Mensaje entre 10 y 500 caracteres.</li>
                <li className="mb-2">Aceptación del tratamiento de datos.</li>
                <li>
                  Enfoque automático en el primer campo con error al enviar.
                </li>
              </ul>
            </div>
          </div>

          <div className="alert alert-info mt-4 mb-0" role="note">
            <i className="bi bi-shield-check me-2" aria-hidden="true"></i>
            Los campos usan <code>label</code>, <code>aria-invalid</code> y{' '}
            <code>aria-describedby</code> para que los errores también sean accesibles con
            lectores de pantalla.
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h2 className="h4 fw-bold mb-4">Formulario de contacto</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
