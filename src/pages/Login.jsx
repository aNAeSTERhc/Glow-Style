import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { api } from '../utils/api.js';
import { validarLogin, hayErrores } from '../utils/validators.js';
import { useAuth } from '../context/AuthContext.jsx';
import Field from '../components/Field.jsx';
import Captcha from '../components/Captcha.jsx';
import PasswordInput from '../components/PasswordInput.jsx';

export default function Login() {
  const [f, setF] = useState({ email: '', password: '', captcha: '' });
  const [captchaId, setCaptchaId] = useState('');
  const [recarga, setRecarga] = useState(0);
  const [errores, setErrores] = useState({});
  const [msg, setMsg] = useState(null);
  const [cargando, setCargando] = useState(false);
  const { iniciar } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  const enviar = async (e) => {
    e.preventDefault();
    setMsg(null);
    const er = validarLogin(f);
    setErrores(er);
    if (hayErrores(er)) return;

    setCargando(true);
    try {
      const data = await api('/auth/login', {
        method: 'POST',
        body: { email: f.email.trim(), password: f.password, captchaId, captchaTexto: f.captcha.trim() },
      });
      iniciar(data);
      nav(loc.state?.desde || '/panel/productos', { replace: true });
    } catch (err) {
      setMsg(err.message);
      setF((p) => ({ ...p, captcha: '' }));
      setRecarga((n) => n + 1); // el CAPTCHA es de un solo uso
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="page narrow">
      <form className="card form" onSubmit={enviar} noValidate>
        <h2>Iniciar sesión</h2>
        <p className="muted">Accede al panel de administración de Glow &amp; Style.</p>
        {msg && <div className="alert error">{msg}</div>}

        <Field id="email" label="Correo electrónico" error={errores.email}>
          <input id="email" type="email" value={f.email} onChange={(e) => set('email')(e.target.value)} placeholder="tucorreo@ejemplo.com" autoComplete="email" className={errores.email ? 'invalid' : ''} />
        </Field>
        <Field id="password" label="Contraseña" error={errores.password}>
          <PasswordInput id="password" value={f.password} onChange={set('password')} error={errores.password} placeholder="Tu contraseña" autoComplete="current-password" />
        </Field>
        <Captcha valor={f.captcha} onChange={set('captcha')} onId={setCaptchaId} error={errores.captcha} recarga={recarga} />

        <button className="btn btn-block" disabled={cargando}>{cargando ? 'Ingresando…' : 'Ingresar'}</button>
        <p className="links">
          <Link to="/olvide">¿Olvidaste tu contraseña?</Link>
          <span>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></span>
        </p>
      </form>
    </div>
  );
}
