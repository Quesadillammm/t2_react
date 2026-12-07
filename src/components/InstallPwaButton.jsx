import { useEffect, useState } from 'react';

export function InstallPwaButton() {
  const [eventoInstalacion, setEventoInstalacion] = useState(null);
  const [instalada, setInstalada] = useState(
    () => window.matchMedia('(display-mode: standalone)').matches
  );

  useEffect(() => {
    const alPoderInstalar = (evento) => {
      evento.preventDefault();
      setEventoInstalacion(evento);
    };

    const alInstalar = () => {
      setInstalada(true);
      setEventoInstalacion(null);
    };

    window.addEventListener('beforeinstallprompt', alPoderInstalar);
    window.addEventListener('appinstalled', alInstalar);

    return () => {
      window.removeEventListener('beforeinstallprompt', alPoderInstalar);
      window.removeEventListener('appinstalled', alInstalar);
    };
  }, []);

  if (instalada) {
    return (
      <span className="badge text-bg-success align-self-center py-2 px-3">
        <i className="bi bi-check-circle me-1" aria-hidden="true"></i>
        Aplicación instalada
      </span>
    );
  }

  if (!eventoInstalacion) {
    return null;
  }

  const instalar = async () => {
    eventoInstalacion.prompt();
    await eventoInstalacion.userChoice;
    setEventoInstalacion(null);
  };

  return (
    <button type="button" className="btn btn-outline-primary btn-lg px-4" onClick={instalar}>
      <i className="bi bi-download me-2" aria-hidden="true"></i>
      Instalar app
    </button>
  );
}
