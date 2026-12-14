import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ roles }) {
  const { usuario } = useAuth();
  const loc = useLocation();
  if (!usuario) return <Navigate to="/login" replace state={{ desde: loc.pathname }} />;
  if (roles && !roles.includes(usuario.rol))
    return (
      <div className="page narrow">
        <div className="alert error">No tienes permiso para ver esta página.</div>
      </div>
    );
  return <Outlet />;
}
