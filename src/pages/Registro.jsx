import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../utils/api.js';
import { validarRegistro, hayErrores } from '../utils/validators.js';
import Field from '../components/Field.jsx';
import PasswordInput from '../components/PasswordInput.jsx';
import StrengthBar from '../components/StrengthBar.jsx';

export default function Registro() {
  const [f, setF] = useState({ nombre: '', email: '', password: '', confirmar: '' });
  const [errores, setErrores] = useState({});
  const [msg, setMsg] = useState(null);
  const [ok, setOk] = useState(false);
  const [cargando, setCargando] = useState(false);
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  const enviar = async (e) => {
    e.preventDefault();
    setMsg(null);
    const er = validarRegistro(f);
    setErrores(er);
    if (hayErrores(er)) return;
    setCargando(true);
    try {
      await api('/auth/registro', { method: 'POST', body: { nombre: f.nombre.trim(), email: f.email.trim(), password: f.password } });
      setOk(true);
    } catch (err) {
      setMsg(err.message);
    } finally {
      setCargando(false);
    }
  };

  if (ok)
    return (
      <div className="page narrow">
        <div className="card form">
          <div className="alert success">¡Cuenta creada con éxito!</div>
          <Link to="/login" className="btn btn-block">Iniciar sesión</Link>
        </div>
      </div>
    );

  return (
    <div className="page narrow">
      <form className="card form" onSubmit={enviar} noValidate>
        <h2>Crear cuenta</h2>
        {msg && <div className="alert error">{msg}</div>}
        <Field id="nombre" label="Nombre completo" error={errores.nombre}>
          <input id="nombre" value={f.nombre} onChange={(e) => set('nombre')(e.target.value)} placeholder="Tu nombre" autoComplete="name" className={errores.nombre ? 'invalid' : ''} />
        </Field>
        <Field id="email" label="Correo electrónico" error={errores.email}>
          <input id="email" type="email" value={f.email} onChange={(e) => set('email')(e.target.value)} placeholder="tucorreo@ejemplo.com" autoComplete="email" className={errores.email ? 'invalid' : ''} />
        </Field>
        <Field id="password" label="Contraseña" error={errores.password}>
          <PasswordInput id="password" value={f.password} onChange={set('password')} error={errores.password} placeholder="Mín. 8 caracteres" autoComplete="new-password" />
          <StrengthBar password={f.password} />
        </Field>
        <Field id="confirmar" label="Confirmar contraseña" error={errores.confirmar}>
          <PasswordInput id="confirmar" value={f.confirmar} onChange={set('confirmar')} error={errores.confirmar} placeholder="Repite la contraseña" autoComplete="new-password" />
        </Field>
        <button className="btn btn-block" disabled={cargando}>{cargando ? 'Creando…' : 'Registrarme'}</button>
        <p className="links"><span>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></span></p>
      </form>
    </div>
  );
}
