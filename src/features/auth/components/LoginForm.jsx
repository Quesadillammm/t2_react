import { useState } from 'react';

const estadoInicial = { correo: '', clave: '' };

function validar(datos) {
  const errores = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.correo.trim())) {
    errores.correo = 'Ingresa un correo electrónico válido.';
  }
  if (datos.clave.length < 6) {
    errores.clave = 'La contraseña debe tener al menos 6 caracteres.';
  }
  return errores;
}

export function LoginForm() {
  const [datos, setDatos] = useState(estadoInicial);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const alCambiar = (e) => {
    const { name, value } = e.target;
    setDatos((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: '' }));
    setEnviado(false);
  };

  const alEnviar = async (e) => {
    e.preventDefault();
    const encontrados = validar(datos);
    setErrores(encontrados);
    const primero = Object.keys(encontrados)[0];
    if (primero) {
      document.getElementById(`login-${primero}`)?.focus();
      return;
    }
    setEnviando(true);
    await new Promise((r) => setTimeout(r, 700));
    setEnviando(false);
    setEnviado(true);
    setDatos(estadoInicial);
  };

  return (
    <form onSubmit={alEnviar} noValidate>
      <div aria-live="polite">
        {enviado && (
          <div className="alert alert-success" role="status">
            <i className="bi bi-check-circle me-2" aria-hidden="true"></i>
            Inicio de sesión simulado correctamente.
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="login-correo" className="form-label fw-semibold">
          Correo electrónico <span className="text-danger">*</span>
        </label>
        <input
          id="login-correo"
          name="correo"
          type="email"
          className={`form-control${errores.correo ? ' is-invalid' : ''}`}
          value={datos.correo}
          onChange={alCambiar}
          autoComplete="email"
          required
          aria-required="true"
          aria-invalid={Boolean(errores.correo)}
          aria-describedby={errores.correo ? 'error-login-correo' : undefined}
          placeholder="ana@ejemplo.com"
        />
        {errores.correo && (
          <div id="error-login-correo" className="invalid-feedback">
            {errores.correo}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="login-clave" className="form-label fw-semibold">
          Contraseña <span className="text-danger">*</span>
        </label>
        <input
          id="login-clave"
          name="clave"
          type="password"
          className={`form-control${errores.clave ? ' is-invalid' : ''}`}
          value={datos.clave}
          onChange={alCambiar}
          autoComplete="current-password"
          required
          aria-required="true"
          aria-invalid={Boolean(errores.clave)}
          aria-describedby={errores.clave ? 'error-login-clave' : undefined}
          placeholder="Tu contraseña"
        />
        {errores.clave && (
          <div id="error-login-clave" className="invalid-feedback">
            {errores.clave}
          </div>
        )}
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
        {enviando ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            Ingresando...
          </>
        ) : (
          <>
            <i className="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>
            Iniciar sesión
          </>
        )}
      </button>
    </form>
  );
}
