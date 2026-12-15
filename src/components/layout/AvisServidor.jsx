import { useEffect, useState } from 'react';
import { getIdioma } from '../../utils/idiomaNavegador';

const texts = {
  es: {
    cargando: 'Despertando el servidor… la primera carga puede tardar hasta 1 minuto.',
    error: 'No se ha podido conectar con el servidor. Inténtalo de nuevo en unos segundos.',
  },
  ca: {
    cargando: 'Despertant el servidor… la primera càrrega pot trigar fins a 1 minut.',
    error: "No s'ha pogut connectar amb el servidor. Torna-ho a provar d'aquí a uns segons.",
  },
  en: {
    cargando: 'Waking up the server… the first load can take up to 1 minute.',
    error: 'Could not connect to the server. Please try again in a few seconds.',
  },
};

const AvisServidor = () => {
  const [estado, setEstado] = useState('cargando');

  useEffect(() => {
    const despertarServidor = async () => {
      let base = 'http://localhost:8080';
      if (import.meta.env.VITE_API_URL) {
        base = import.meta.env.VITE_API_URL.replace('/api/v1', '');
      }
      try {
        const respuesta = await fetch(`${base}/api/enums/all`);
        if (respuesta.ok) {
          setEstado('ok');
        } else {
          setEstado('error');
        }
      } catch {
        setEstado('error');
      }
    };
    despertarServidor();
  }, []);

  if (estado === 'ok') {
    return null;
  }

  const textosIdioma = texts[getIdioma()];

  return (
    <div
      role="status"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        padding: '6px 12px',
        textAlign: 'center',
        fontSize: '0.9rem',
        background: 'var(--color-warning)',
        color: 'var(--color-text)',
      }}
    >
      {textosIdioma[estado]}
    </div>
  );
};

export default AvisServidor;
