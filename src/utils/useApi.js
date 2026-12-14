import { useCallback } from 'react';
import { api } from './api.js';
import { useAuth } from '../context/AuthContext.jsx';

// Llamadas a la API con el token de la sesión; si vence (401) cierra la sesión.
export function useApi() {
  const { token, expirar } = useAuth();
  return useCallback(
    async (path, opts = {}) => {
      try {
        return await api(path, { ...opts, token });
      } catch (e) {
        if (e.status === 401) expirar();
        throw e;
      }
    },
    [token, expirar]
  );
}
