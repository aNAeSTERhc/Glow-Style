import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApi } from '../utils/useApi.js';
import { validarProducto, hayErrores } from '../utils/validators.js';
import Field from '../components/Field.jsx';

const VACIO = { nombre: '', categoria: '', precio: '', stock: '', imagen: '' };

export default function ProductoForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const call = useApi();
  const nav = useNavigate();
  const [f, setF] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [msg, setMsg] = useState(null);
  const [cargando, setCargando] = useState(editando);
  const [guardando, setGuardando] = useState(false);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  useEffect(() => {
    if (!editando) return;
    call(`/productos/${id}`)
      .then((p) => setF({ nombre: p.nombre, categoria: p.categoria, precio: String(p.precio), stock: String(p.stock), imagen: p.imagen || '' }))
      .catch((e) => setMsg({ tipo: 'error', texto: e.message }))
      .finally(() => setCargando(false));
  }, [id, editando, call]);

  const enviar = async (e) => {
    e.preventDefault();
    setMsg(null);
    const er = validarProducto(f);
    setErrores(er);
    if (hayErrores(er)) return;
    setGuardando(true);
    try {
      const body = { ...f, nombre: f.nombre.trim(), precio: Number(f.precio), stock: Number(f.stock), imagen: f.imagen.trim() || null };
      await call(editando ? `/productos/${id}` : '/productos', { method: editando ? 'PUT' : 'POST', body });
      nav('/panel/productos');
    } catch (err) {
      setMsg({ tipo: 'error', texto: [err.message, ...err.errores].join(' · ') });
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) return <div className="page narrow"><p className="muted">Cargando…</p></div>;

  return (
    <div className="page narrow">
      <form className="card form" onSubmit={enviar} noValidate>
        <h2>{editando ? 'Editar producto' : 'Nuevo producto'}</h2>
        {msg && <div className={`alert ${msg.tipo}`}>{msg.texto}</div>}

        <Field id="nombre" label="Nombre" error={errores.nombre}>
          <input id="nombre" value={f.nombre} onChange={set('nombre')} className={errores.nombre ? 'invalid' : ''} />
        </Field>
        <Field id="categoria" label="Categoría" error={errores.categoria}>
          <select id="categoria" value={f.categoria} onChange={set('categoria')} className={errores.categoria ? 'invalid' : ''}>
            <option value="">Selecciona…</option>
            <option>Ropa</option>
            <option>Accesorios</option>
            <option>Maquillaje</option>
          </select>
        </Field>
        <div className="grid-2">
          <Field id="precio" label="Precio ($)" error={errores.precio}>
            <input id="precio" type="number" step="0.01" min="0" value={f.precio} onChange={set('precio')} className={errores.precio ? 'invalid' : ''} />
          </Field>
          <Field id="stock" label="Stock" error={errores.stock}>
            <input id="stock" type="number" step="1" min="0" value={f.stock} onChange={set('stock')} className={errores.stock ? 'invalid' : ''} />
          </Field>
        </div>
        <Field id="imagen" label="URL de imagen (opcional)" error={errores.imagen}>
          <input id="imagen" value={f.imagen} onChange={set('imagen')} placeholder="https://..." className={errores.imagen ? 'invalid' : ''} />
        </Field>

        <div className="form-actions">
          <Link to="/panel/productos" className="btn btn-outline">Cancelar</Link>
          <button className="btn" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar'}</button>
        </div>
      </form>
    </div>
  );
}
