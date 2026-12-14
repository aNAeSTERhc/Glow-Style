import { useEffect, useState } from 'react';
import { useApi } from '../utils/useApi.js';

export default function Logs() {
  const call = useApi();
  const [logs, setLogs] = useState([]);
  const [usuario, setUsuario] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  const cargar = async (u = '') => {
    setCargando(true);
    setError('');
    try {
      setLogs(await call(`/logs${u ? `?usuario=${encodeURIComponent(u)}` : ''}`));
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="page">
      <div className="page-head"><h2>Log de acceso</h2></div>
      <form className="filters" onSubmit={(e) => { e.preventDefault(); cargar(usuario.trim()); }}>
        <input placeholder="Filtrar por correo exacto…" value={usuario} onChange={(e) => setUsuario(e.target.value)} />
        <button className="btn btn-sm">Filtrar</button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => { setUsuario(''); cargar(); }}>Limpiar</button>
      </form>
      {error && <div className="alert error">{error}</div>}
      {cargando ? (
        <p className="muted">Cargando…</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Fecha</th><th>Usuario</th><th>Evento</th><th>IP</th><th>Navegador</th></tr></thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.id}>
                  <td data-label="Fecha">{new Date(l.fecha).toLocaleString('es-BO')}</td>
                  <td data-label="Usuario">{l.usuario}</td>
                  <td data-label="Evento"><span className={`pill ev-${l.evento}`}>{l.evento}</span></td>
                  <td data-label="IP">{l.ip}</td>
                  <td data-label="Navegador" className="ua">{l.browser}</td>
                </tr>
              ))}
              {logs.length === 0 && <tr><td colSpan="5" className="muted">Sin registros.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
