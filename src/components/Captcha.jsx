import { useEffect, useState, useCallback } from 'react';
import { api } from '../utils/api.js';

// Muestra el CAPTCHA del backend. `recarga` cambia para forzar uno nuevo.
export default function Captcha({ valor, onChange, onId, error, recarga }) {
  const [captcha, setCaptcha] = useState(null);
  const [fallo, setFallo] = useState(false);

  const cargar = useCallback(async () => {
    setFallo(false);
    try {
      const c = await api('/auth/captcha');
      setCaptcha(c);
      onId(c.id);
    } catch {
      setFallo(true);
    }
  }, [onId]);

  useEffect(() => {
    cargar();
  }, [cargar, recarga]);

  return (
    <div className="field">
      <label htmlFor="captcha">Verificación (CAPTCHA)</label>
      <div className="captcha-row">
        <div className="captcha-img" dangerouslySetInnerHTML={{ __html: captcha?.svg || '' }} />
        <button type="button" className="btn btn-outline btn-sm" onClick={cargar} title="Nuevo CAPTCHA" aria-label="Nuevo CAPTCHA">
          <i className="fa-solid fa-rotate"></i>
        </button>
      </div>
      {fallo && <small className="err">No se pudo cargar el CAPTCHA. Revisa que el backend esté activo.</small>}
      <input id="captcha" value={valor} onChange={(e) => onChange(e.target.value)} placeholder="Escribe el texto de la imagen" autoComplete="off" className={error ? 'invalid' : ''} />
      {error && <small className="err">{error}</small>}
    </div>
  );
}
