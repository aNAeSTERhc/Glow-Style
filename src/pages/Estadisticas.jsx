import { useEffect, useState } from 'react';
import { useApi } from '../utils/useApi.js';

function Barras({ titulo, labels, valores, formato }) {
  const max = Math.max(1, ...valores);
  return (
    <div className="card chart">
      <h3>{titulo}</h3>
      {labels.map((l, i) => (
        <div className="bar-row" key={l}>
          <span className="bar-label">{l}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${(valores[i] / max) * 100}%` }}></div>
          </div>
          <span className="bar-value">{formato(valores[i])}</span>
        </div>
      ))}
    </div>
  );
}

export default function Estadisticas() {
  const call = useApi();
  const [d, setD] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    call('/estadisticas/productos-por-categoria').then(setD).catch((e) => setError(e.message));
  }, [call]);

  return (
    <section className="page">
      <div className="page-head"><h2>Estadísticas</h2></div>
      {error && <div className="alert error">{error}</div>}
      {!d && !error && <p className="muted">Cargando…</p>}
      {d && (
        <div className="grid-2">
          <Barras titulo="Productos por categoría" labels={d.labels} valores={d.cantidades} formato={(v) => v} />
          <Barras titulo="Valor de inventario por categoría" labels={d.labels} valores={d.valores} formato={(v) => `$${v.toFixed(2)}`} />
        </div>
      )}
    </section>
  );
}
