import { useState } from 'react';
import { ProfileCard } from '../../../components/Props/ProfileCard';

const perfiles = [
  {
    id: 1,
    nombre: 'Ana Torres',
    rol: 'Frontend Developer',
    descripcion:
      'Especialista en interfaces accesibles con React, diseño responsivo y componentes reutilizables.',
    habilidades: ['React', 'JavaScript', 'Bootstrap'],
    destacado: true,
  },
  {
    id: 2,
    nombre: 'Carlos Pérez',
    rol: 'Backend Developer',
    descripcion:
      'Construye APIs REST y modela bases de datos. Se encarga de la integración con el frontend.',
    habilidades: ['Node.js', 'Express', 'SQL'],
  },
  {
    id: 3,
    nombre: 'María Gómez',
    rol: 'UI / UX Designer',
    descripcion:
      'Diseña flujos claros y prototipos centrados en el usuario, cuidando contraste y jerarquía visual.',
    habilidades: ['Figma', 'Accesibilidad', 'Prototipado'],
  },
];

const codigoEjemplo = `<ProfileCard
  nombre="Ana Torres"
  rol="Frontend Developer"
  habilidades={['React', 'JavaScript']}
  destacado
  onVerPerfil={setSeleccionado}
/>`;

export function PropsDemo() {
  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <section className="container py-5">
      <span className="badge text-bg-primary mb-2">Ejercicio de props</span>
      <h1 className="fw-bold mb-3">Comunicación entre componentes con props</h1>
      <p className="lead text-secondary mb-4">
        El componente <code>ProfileCard</code> recibe datos desde este componente padre. Las
        props son de solo lectura y se validan con <code>PropTypes</code>.
      </p>

      <div aria-live="polite">
        {seleccionado && (
          <div className="alert alert-success" role="status">
            <i className="bi bi-check-circle me-2" aria-hidden="true"></i>
            Perfil seleccionado: <strong>{seleccionado}</strong>
          </div>
        )}
      </div>

      <div className="row g-4 mb-5">
        {perfiles.map((perfil) => (
          <div className="col-md-6 col-xl-4" key={perfil.id}>
            <ProfileCard {...perfil} onVerPerfil={setSeleccionado}>
              <p className="small text-secondary mb-0">
                <i className="bi bi-check2-circle me-1" aria-hidden="true"></i>
                Disponible para nuevos proyectos
              </p>
            </ProfileCard>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h5 fw-bold mb-3">¿Qué demuestra este ejercicio?</h2>
              <ul className="mb-0">
                <li className="mb-2">
                  <strong>Destructuring:</strong> el componente recibe un objeto y extrae solo las
                  props que necesita.
                </li>
                <li className="mb-2">
                  <strong>Valores por defecto:</strong> <code>habilidades</code> y{' '}
                  <code>destacado</code> funcionan aunque el padre no los envíe.
                </li>
                <li className="mb-2">
                  <strong>PropTypes:</strong> documentan el tipo de cada prop y ayudan a detectar
                  errores durante el desarrollo.
                </li>
                <li className="mb-2">
                  <strong>Callback prop:</strong> <code>onVerPerfil</code> permite que el hijo
                  notifique al padre y actualice su estado.
                </li>
                <li>
                  <strong>Children:</strong> el contenido interno de la tarjeta se pasa como una
                  prop especial.
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h5 fw-bold mb-3">Uso del componente</h2>
              <pre className="bg-dark text-white p-3 rounded mb-0 overflow-auto">
                <code>{codigoEjemplo}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
