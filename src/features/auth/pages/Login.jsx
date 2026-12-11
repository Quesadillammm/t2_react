import { Link } from 'react-router-dom';
import { LoginForm } from '../components/LoginForm';

export function Login() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="feature-icon mb-3 mx-auto">
                  <i className="bi bi-person-circle" aria-hidden="true"></i>
                </span>
                <h1 className="h3 fw-bold mb-1">Iniciar sesión</h1>
                <p className="text-secondary mb-0">Ingresa con tu correo y contraseña.</p>
              </div>

              <LoginForm />

              <hr className="my-4" />
              <p className="small text-center mb-2">
                <Link to="/recuperar">¿Olvidaste tu contraseña?</Link>
              </p>
              <p className="small text-center mb-0">
                ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
