import { useState } from 'react';

export function ForgotPasswordForm() {
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const alEnviar = async (e) => {
    e.preventDefault();
    setEnviado(false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.trim())) {
      setError('Ingresa un correo electrónico válido.');
      document.getElementById('forgot-correo')?.focus();
      return;
    }
    setError('');
    setEnviando(true);
    await new Promise((r) => setTimeout(r, 700));
    setEnviando(false);
    setEnviado(true);
    setCorreo('');
  };

  return (
    <form onSubmit={alEnviar} noValidate>
      <div aria-live="polite">
        {enviado && (
          <div className="alert alert-success" role="status">
            <i className="bi bi-check-circle me-2" aria-hidden="true"></i>
            Si el correo existe, recibirás instrucciones para restablecer tu contraseña.
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="forgot-correo" className="form-label fw-semibold">
          Correo electrónico <span className="text-danger">*</span>
        </label>
        <input
          id="forgot-correo"
          name="correo"
          type="email"
          className={`form-control${error ? ' is-invalid' : ''}`}
          value={correo}
          onChange={(e) => {
            setCorreo(e.target.value);
            setError('');
            setEnviado(false);
          }}
          autoComplete="email"
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'error-forgot-correo' : undefined}
          placeholder="ana@ejemplo.com"
        />
        {error && (
          <div id="error-forgot-correo" className="invalid-feedback">
            {error}
          </div>
        )}
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
        {enviando ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            Enviando...
          </>
        ) : (
          <>
            <i className="bi bi-envelope me-2" aria-hidden="true"></i>
            Enviar instrucciones
          </>
        )}
      </button>
    </form>
  );
}
