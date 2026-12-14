import { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../utils/api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function leer() {
  try {
    return JSON.parse(localStorage.getItem('gs_sesion')) || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(leer); // { token, usuario }

  const iniciar = useCallback((data) => {
    localStorage.setItem('gs_sesion', JSON.stringify(data));
    setSesion(data);
  }, []);

  const cerrar = useCallback(async () => {
    const actual = leer();
    try {
      if (actual?.token) await api('/auth/logout', { method: 'POST', token: actual.token });
    } catch {
      /* si el token venció igual cerramos localmente */
    }
    localStorage.removeItem('gs_sesion');
    setSesion(null);
  }, []);

  // Si el servidor responde 401 (token vencido) se limpia la sesión
  const expirar = useCallback(() => {
    localStorage.removeItem('gs_sesion');
    setSesion(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ usuario: sesion?.usuario || null, token: sesion?.token || null, iniciar, cerrar, expirar }}
    >
      {children}
    </AuthContext.Provider>
  );
}
