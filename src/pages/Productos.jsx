import { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../utils/useApi.js';
import { useAuth } from '../context/AuthContext.jsx';

const money = (n) => `$${Number(n).toFixed(2)}`;

export default function Productos() {
  const call = useApi();
  const { usuario } = useAuth();
  const esAdmin = usuario.rol === 'admin';
  console.log('Usuario:', usuario);
console.log('¿Es administrador?:', esAdmin);
  const [lista, setLista] = useState([]);
  const [cat, setCat] = useState('');
  const [q, setQ] = useState('');
  const [verEliminados, setVerEliminados] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [msg, setMsg] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    try {
      const params = new URLSearchParams();
      if (cat) params.set('categoria', cat);
      if (esAdmin && verEliminados) params.set('todos', 'true');
      setLista(await call(`/productos?${params}`));
    } catch (e) {
      setMsg({ tipo: 'error', texto: e.message });
    } finally {
      setCargando(false);
    }
  }, [call, cat, verEliminados, esAdmin]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const filtrada = useMemo(
    () => lista.filter((p) => p.nombre.toLowerCase().includes(q.trim().toLowerCase())),
    [lista, q]
  );

  const accion = async (fn, ok) => {
    setMsg(null);
    try {
      await fn();
      setMsg({ tipo: 'success', texto: ok });
      cargar();
    } catch (e) {
      setMsg({ tipo: 'error', texto: e.message });
    }
  };

  const eliminar = (p) => {
    if (window.confirm(`¿Eliminar "${p.nombre}"? (eliminación lógica, se puede restaurar)`))
      accion(() => call(`/productos/${p.id}`, { method: 'DELETE' }), 'Producto eliminado');
  };
  const restaurar = (p) => accion(() => call(`/productos/${p.id}/restaurar`, { method: 'PATCH' }), 'Producto restaurado');

  const reportePdf = async () => {
    try {
      const blob = await call('/reportes/productos.pdf', { blob: true });
      window.open(URL.createObjectURL(blob), '_blank');
    } catch (e) {
      setMsg({ tipo: 'error', texto: e.message });
    }
  };

  return (
    <section className="page">
      <div className="page-head">
        <h2>Productos</h2>
        <div className="actions">
          <button className="btn btn-outline btn-sm" onClick={reportePdf}><i className="fa-solid fa-file-pdf"></i> Reporte PDF</button>
          <Link to="/panel/productos/nuevo" className="btn btn-sm"><i className="fa-solid fa-plus"></i> Nuevo producto</Link>
        </div>
      </div>

      {msg && <div className={`alert ${msg.tipo}`}>{msg.texto}</div>}

      <div className="filters">
        <input placeholder="Buscar por nombre…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar" />
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Categoría">
          <option value="">Todas las categorías</option>
          <option>Ropa</option>
          <option>Accesorios</option>
          <option>Maquillaje</option>
        </select>
        {esAdmin && (
          <label className="check">
            <input type="checkbox" checked={verEliminados} onChange={(e) => setVerEliminados(e.target.checked)} /> Ver eliminados
          </label>
        )}
      </div>

      {cargando ? (
        <p className="muted">Cargando…</p>
      ) : filtrada.length === 0 ? (
        <div className="empty"><p>No hay productos para mostrar.</p></div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {filtrada.map((p) => (
                <tr key={p.id} className={p.estado === 0 ? 'deleted' : ''}>
                  <td data-label="#">{p.id}</td>
                  <td data-label="Producto">{p.nombre}</td>
                  <td data-label="Categoría">{p.categoria}</td>
                  <td data-label="Precio">{money(p.precio)}</td>
                  <td data-label="Stock">{p.stock}</td>
                  <td data-label="Estado"><span className={`pill ${p.estado ? 'ok' : 'off'}`}>{p.estado ? 'Activo' : 'Eliminado'}</span></td>
                  <td data-label="Acciones" className="row-actions">
                    {p.estado === 1 && <Link to={`/panel/productos/${p.id}/editar`} className="icon-btn" title="Editar"><i className="fa-solid fa-pen"></i></Link>}
                    {esAdmin && p.estado === 1 && <button className="icon-btn danger" title="Eliminar" onClick={() => eliminar(p)}><i className="fa-solid fa-trash"></i></button>}
                    {esAdmin && p.estado === 0 && <button className="icon-btn" title="Restaurar" onClick={() => restaurar(p)}><i className="fa-solid fa-rotate-left"></i></button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
