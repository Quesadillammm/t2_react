import { useState } from 'react';

const estadoInicial = {
  nombre: '',
  correo: '',
  asunto: '',
  mensaje: '',
  acepta: false,
};

const asuntos = [
  { valor: 'consulta', texto: 'Consulta general' },
  { valor: 'soporte', texto: 'Soporte técnico' },
  { valor: 'sugerencia', texto: 'Sugerencia' },
  { valor: 'otro', texto: 'Otro' },
];

function validar(datos) {
  const errores = {};

  if (datos.nombre.trim().length < 3) {
    errores.nombre = 'Escribe tu nombre completo (mínimo 3 caracteres).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.correo.trim())) {
    errores.correo = 'Ingresa un correo electrónico válido.';
  }

  if (!asuntos.some((asunto) => asunto.valor === datos.asunto)) {
    errores.asunto = 'Selecciona un asunto.';
  }

  if (datos.mensaje.trim().length < 10) {
    errores.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
  } else if (datos.mensaje.trim().length > 500) {
    errores.mensaje = 'El mensaje no puede superar los 500 caracteres.';
  }

  if (!datos.acepta) {
    errores.acepta = 'Debes aceptar el tratamiento de datos personales.';
  }

  return errores;
}

async function enviarMensaje(datos) {
  await new Promise((resolve) => setTimeout(resolve, 700));

  try {
    const guardados = JSON.parse(localStorage.getItem('mensajes-contacto') ?? '[]');
    const mensajes = Array.isArray(guardados) ? guardados : [];
    const nuevoMensaje = { ...datos, fecha: new Date().toISOString() };
    localStorage.setItem(
      'mensajes-contacto',
      JSON.stringify([...mensajes, nuevoMensaje].slice(-10))
    );
  } catch {
    // Si el navegador bloquea localStorage, el envío simulado continúa.
  }
}

export function ContactForm() {
  const [datos, setDatos] = useState(estadoInicial);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState('');

  const alCambiar = (evento) => {
    const { name, value, type, checked } = evento.target;

    setDatos((anteriores) => ({
      ...anteriores,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrores((anteriores) => ({ ...anteriores, [name]: '' }));
    setEnviado(false);
    setErrorEnvio('');
  };

  const alEnviar = async (evento) => {
    evento.preventDefault();

    const erroresEncontrados = validar(datos);
    setErrores(erroresEncontrados);

    const primerError = Object.keys(erroresEncontrados)[0];
    if (primerError) {
      document.getElementById(`campo-${primerError}`)?.focus();
      return;
    }

    setEnviando(true);
    setErrorEnvio('');

    try {
      await enviarMensaje(datos);
      setEnviado(true);
      setDatos(estadoInicial);
    } catch {
      setErrorEnvio('No se pudo procesar el mensaje. Intenta de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={alEnviar} noValidate>
      <div aria-live="polite">
        {enviado && (
          <div className="alert alert-success" role="status">
            <i className="bi bi-check-circle me-2" aria-hidden="true"></i>
            ¡Mensaje enviado! Gracias por escribirnos. Te responderemos pronto.
          </div>
        )}
        {errorEnvio && (
          <div className="alert alert-danger" role="alert">
            {errorEnvio}
          </div>
        )}
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="campo-nombre" className="form-label fw-semibold">
            Nombre completo <span className="text-danger">*</span>
          </label>
          <input
            id="campo-nombre"
            name="nombre"
            type="text"
            className={`form-control${errores.nombre ? ' is-invalid' : ''}`}
            value={datos.nombre}
            onChange={alCambiar}
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(errores.nombre)}
            aria-describedby={errores.nombre ? 'error-nombre' : undefined}
            placeholder="Ej. Ana Torres"
          />
          {errores.nombre && (
            <div id="error-nombre" className="invalid-feedback">
              {errores.nombre}
            </div>
          )}
        </div>

        <div className="col-md-6">
          <label htmlFor="campo-correo" className="form-label fw-semibold">
            Correo electrónico <span className="text-danger">*</span>
          </label>
          <input
            id="campo-correo"
            name="correo"
            type="email"
            className={`form-control${errores.correo ? ' is-invalid' : ''}`}
            value={datos.correo}
            onChange={alCambiar}
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errores.correo)}
            aria-describedby={errores.correo ? 'error-correo' : undefined}
            placeholder="ana@ejemplo.com"
          />
          {errores.correo && (
            <div id="error-correo" className="invalid-feedback">
              {errores.correo}
            </div>
          )}
        </div>

        <div className="col-12">
          <label htmlFor="campo-asunto" className="form-label fw-semibold">
            Asunto <span className="text-danger">*</span>
          </label>
          <select
            id="campo-asunto"
            name="asunto"
            className={`form-select${errores.asunto ? ' is-invalid' : ''}`}
            value={datos.asunto}
            onChange={alCambiar}
            required
            aria-required="true"
            aria-invalid={Boolean(errores.asunto)}
            aria-describedby={errores.asunto ? 'error-asunto' : undefined}
          >
            <option value="">Selecciona una opción...</option>
            {asuntos.map(({ valor, texto }) => (
              <option value={valor} key={valor}>
                {texto}
              </option>
            ))}
          </select>
          {errores.asunto && (
            <div id="error-asunto" className="invalid-feedback">
              {errores.asunto}
            </div>
          )}
        </div>

        <div className="col-12">
          <label htmlFor="campo-mensaje" className="form-label fw-semibold">
            Mensaje <span className="text-danger">*</span>
          </label>
          <textarea
            id="campo-mensaje"
            name="mensaje"
            className={`form-control${errores.mensaje ? ' is-invalid' : ''}`}
            rows="5"
            maxLength="500"
            value={datos.mensaje}
            onChange={alCambiar}
            required
            aria-required="true"
            aria-invalid={Boolean(errores.mensaje)}
            aria-describedby={`${errores.mensaje ? 'error-mensaje ' : ''}contador-mensaje`}
            placeholder="Cuéntanos en qué podemos ayudarte..."
          ></textarea>
          {errores.mensaje && (
            <div id="error-mensaje" className="invalid-feedback">
              {errores.mensaje}
            </div>
          )}
          <div id="contador-mensaje" className="form-text text-end">
            {datos.mensaje.length} / 500 caracteres
          </div>
        </div>

        <div className="col-12">
          <div className="form-check">
            <input
              id="campo-acepta"
              name="acepta"
              type="checkbox"
              className={`form-check-input${errores.acepta ? ' is-invalid' : ''}`}
              checked={datos.acepta}
              onChange={alCambiar}
              required
              aria-required="true"
              aria-invalid={Boolean(errores.acepta)}
              aria-describedby={errores.acepta ? 'error-acepta' : undefined}
            />
            <label htmlFor="campo-acepta" className="form-check-label">
              Acepto el tratamiento de mis datos personales. <span className="text-danger">*</span>
            </label>
            {errores.acepta && (
              <div id="error-acepta" className="invalid-feedback">
                {errores.acepta}
              </div>
            )}
          </div>
        </div>

        <div className="col-12 d-flex flex-column flex-sm-row align-items-sm-center gap-3">
          <button type="submit" className="btn btn-primary btn-lg px-4" disabled={enviando}>
            {enviando ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  aria-hidden="true"
                ></span>
                Enviando...
              </>
            ) : (
              <>
                <i className="bi bi-send me-2" aria-hidden="true"></i>
                Enviar mensaje
              </>
            )}
          </button>
          <p className="small text-secondary mb-0">
            Demostración local: el mensaje se guarda en <code>localStorage</code>.
          </p>
        </div>
      </div>
    </form>
  );
}
