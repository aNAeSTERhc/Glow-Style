import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../utils/api.js';
import { emailOk } from '../utils/validators.js';
import Field from '../components/Field.jsx';

export default function Olvide() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState(null);
  const [cargando, setCargando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (!emailOk(email)) return setError('Escribe un correo válido');
    setError('');
    setCargando(true);
    try {
      const r = await api('/auth/olvide', { method: 'POST', body: { email: email.trim() } });
      setMsg({ tipo: 'success', texto: r.mensaje });
    } catch (err) {
      setMsg({ tipo: 'error', texto: err.message });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="page narrow">
      <form className="card form" onSubmit={enviar} noValidate>
        <h2>Recuperar contraseña</h2>
        <p className="muted">Te enviaremos un enlace (válido 15 minutos) para crear una nueva contraseña.</p>
        {msg && <div className={`alert ${msg.tipo}`}>{msg.texto}</div>}
        <Field id="email" label="Correo electrónico" error={error}>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tucorreo@ejemplo.com" className={error ? 'invalid' : ''} />
        </Field>
        <button className="btn btn-block" disabled={cargando}>{cargando ? 'Enviando…' : 'Enviar enlace'}</button>
        <p className="links"><Link to="/login">Volver a iniciar sesión</Link></p>
      </form>
    </div>
  );
}
