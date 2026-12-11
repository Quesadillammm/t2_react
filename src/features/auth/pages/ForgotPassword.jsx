import { Link } from 'react-router-dom';
import { ForgotPasswordForm } from '../components/ForgotPasswordForm';

export function ForgotPassword() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="feature-icon mb-3 mx-auto">
                  <i className="bi bi-key" aria-hidden="true"></i>
                </span>
                <h1 className="h3 fw-bold mb-1">Recuperar contraseña</h1>
                <p className="text-secondary mb-0">
                  Te enviaremos instrucciones a tu correo.
                </p>
              </div>

              <ForgotPasswordForm />

              <hr className="my-4" />
              <p className="small text-center mb-0">
                <Link to="/login">Volver a iniciar sesión</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
