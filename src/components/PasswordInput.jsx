import { useState } from 'react';

export default function PasswordInput({ id, value, onChange, error, placeholder, autoComplete }) {
  const [ver, setVer] = useState(false);
  return (
    <div className="pw-wrap">
      <input id={id} type={ver ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} className={error ? 'invalid' : ''} />
      <button type="button" className="pw-eye" onClick={() => setVer(!ver)} aria-label={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
        <i className={`fa-regular ${ver ? 'fa-eye-slash' : 'fa-eye'}`}></i>
      </button>
    </div>
  );
}
