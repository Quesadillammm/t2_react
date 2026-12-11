import { useState } from 'react';

const estadoInicial = { nombre: '', correo: '', clave: '', confirmar: '' };

function validar(datos) {
  const errores = {};
  if (datos.nombre.trim().length < 3) {
    errores.nombre = 'Escribe tu nombre completo (mínimo 3 caracteres).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.correo.trim())) {
    errores.correo = 'Ingresa un correo electrónico válido.';
  }
  if (datos.clave.length < 6) {
    errores.clave = 'La contraseña debe tener al menos 6 caracteres.';
  }
  if (datos.confirmar !== datos.clave || !datos.confirmar) {
    errores.confirmar = 'Las contraseñas no coinciden.';
  }
  return errores;
}

export function RegisterForm() {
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
      document.getElementById(`reg-${primero}`)?.focus();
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
            Registro simulado correctamente. ¡Bienvenido!
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="reg-nombre" className="form-label fw-semibold">
          Nombre completo <span className="text-danger">*</span>
        </label>
        <input
          id="reg-nombre"
          name="nombre"
          type="text"
          className={`form-control${errores.nombre ? ' is-invalid' : ''}`}
          value={datos.nombre}
          onChange={alCambiar}
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={Boolean(errores.nombre)}
          aria-describedby={errores.nombre ? 'error-reg-nombre' : undefined}
          placeholder="Ej. Ana Torres"
        />
        {errores.nombre && (
          <div id="error-reg-nombre" className="invalid-feedback">
            {errores.nombre}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="reg-correo" className="form-label fw-semibold">
          Correo electrónico <span className="text-danger">*</span>
        </label>
        <input
          id="reg-correo"
          name="correo"
          type="email"
          className={`form-control${errores.correo ? ' is-invalid' : ''}`}
          value={datos.correo}
          onChange={alCambiar}
          autoComplete="email"
          required
          aria-required="true"
          aria-invalid={Boolean(errores.correo)}
          aria-describedby={errores.correo ? 'error-reg-correo' : undefined}
          placeholder="ana@ejemplo.com"
        />
        {errores.correo && (
          <div id="error-reg-correo" className="invalid-feedback">
            {errores.correo}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="reg-clave" className="form-label fw-semibold">
          Contraseña <span className="text-danger">*</span>
        </label>
        <input
          id="reg-clave"
          name="clave"
          type="password"
          className={`form-control${errores.clave ? ' is-invalid' : ''}`}
          value={datos.clave}
          onChange={alCambiar}
          autoComplete="new-password"
          required
          aria-required="true"
          aria-invalid={Boolean(errores.clave)}
          aria-describedby={errores.clave ? 'error-reg-clave' : undefined}
          placeholder="Mínimo 6 caracteres"
        />
        {errores.clave && (
          <div id="error-reg-clave" className="invalid-feedback">
            {errores.clave}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="reg-confirmar" className="form-label fw-semibold">
          Confirmar contraseña <span className="text-danger">*</span>
        </label>
        <input
          id="reg-confirmar"
          name="confirmar"
          type="password"
          className={`form-control${errores.confirmar ? ' is-invalid' : ''}`}
          value={datos.confirmar}
          onChange={alCambiar}
          autoComplete="new-password"
          required
          aria-required="true"
          aria-invalid={Boolean(errores.confirmar)}
          aria-describedby={errores.confirmar ? 'error-reg-confirmar' : undefined}
          placeholder="Repite tu contraseña"
        />
        {errores.confirmar && (
          <div id="error-reg-confirmar" className="invalid-feedback">
            {errores.confirmar}
          </div>
        )}
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
        {enviando ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            Registrando...
          </>
        ) : (
          <>
            <i className="bi bi-person-plus me-2" aria-hidden="true"></i>
            Crear cuenta
          </>
        )}
      </button>
    </form>
  );
}
