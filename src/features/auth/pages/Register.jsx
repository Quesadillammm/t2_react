import { Link } from 'react-router-dom';
import { RegisterForm } from '../components/RegisterForm';

export function Register() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="feature-icon mb-3 mx-auto">
                  <i className="bi bi-person-plus" aria-hidden="true"></i>
                </span>
                <h1 className="h3 fw-bold mb-1">Crear cuenta</h1>
                <p className="text-secondary mb-0">Completa el formulario para registrarte.</p>
              </div>

              <RegisterForm />

              <hr className="my-4" />
              <p className="small text-center mb-0">
                ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
