import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../utils/api.js';
import { fortaleza } from '../utils/validators.js';
import Field from '../components/Field.jsx';
import PasswordInput from '../components/PasswordInput.jsx';
import StrengthBar from '../components/StrengthBar.jsx';

export default function Restablecer() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [errores, setErrores] = useState({});
  const [msg, setMsg] = useState(null);
  const [cargando, setCargando] = useState(false);

  if (!token)
    return (
      <div className="page narrow">
        <div className="alert error">Enlace inválido: falta el token de recuperación.</div>
        <Link to="/olvide" className="btn">Solicitar otro enlace</Link>
      </div>
    );

  const enviar = async (e) => {
    e.preventDefault();
    setMsg(null);
    const er = {};
    if (password.length < 8) er.password = 'Mínimo 8 caracteres';
    else if (fortaleza(password) === 'debil') er.password = 'Contraseña débil: combina mayúsculas, minúsculas, números y símbolos';
    if (confirmar !== password) er.confirmar = 'Las contraseñas no coinciden';
    setErrores(er);
    if (Object.keys(er).length) return;
    setCargando(true);
    try {
      const r = await api('/auth/restablecer', { method: 'POST', body: { token, password } });
      setMsg({ tipo: 'success', texto: r.mensaje, fin: true });
    } catch (err) {
      setMsg({ tipo: 'error', texto: err.message });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="page narrow">
      <form className="card form" onSubmit={enviar} noValidate>
        <h2>Nueva contraseña</h2>
        {msg && <div className={`alert ${msg.tipo}`}>{msg.texto}</div>}
        {msg?.fin ? (
          <Link to="/login" className="btn btn-block">Ir a iniciar sesión</Link>
        ) : (
          <>
            <Field id="password" label="Nueva contraseña" error={errores.password}>
              <PasswordInput id="password" value={password} onChange={setPassword} error={errores.password} autoComplete="new-password" />
              <StrengthBar password={password} />
            </Field>
            <Field id="confirmar" label="Confirmar contraseña" error={errores.confirmar}>
              <PasswordInput id="confirmar" value={confirmar} onChange={setConfirmar} error={errores.confirmar} autoComplete="new-password" />
            </Field>
            <button className="btn btn-block" disabled={cargando}>{cargando ? 'Guardando…' : 'Cambiar contraseña'}</button>
          </>
        )}
      </form>
    </div>
  );
}
