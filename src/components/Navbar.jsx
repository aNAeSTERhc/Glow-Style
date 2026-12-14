import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

// Componente de menú / navegación (responsive: se vuelve hamburguesa en móvil)
export default function Navbar() {
  const { usuario, cerrar } = useAuth();
  const { cantidad } = useCart();
  const [abierto, setAbierto] = useState(false);
  const nav = useNavigate();
  const loc = useLocation();

  // Cierra el menú móvil al cambiar de página
  useEffect(() => setAbierto(false), [loc.pathname, loc.hash]);

  const salir = async () => {
    await cerrar();
    nav('/');
  };
  const cls = ({ isActive }) => (isActive ? 'active' : undefined);

  return (
    <header className="navbar">
      <Link to="/" className="logo">GLOW &amp; STYLE</Link>

      <button className="menu-toggle" aria-label="Abrir menú" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
        <i className={`fa-solid ${abierto ? 'fa-xmark' : 'fa-bars'}`}></i>
      </button>

      <nav className={`nav-links ${abierto ? 'open' : ''}`}>
        <ul>
          <li><NavLink to="/" end className={cls}>Inicio</NavLink></li>
          <li><Link to="/#ropa">Ropa</Link></li>
          <li><Link to="/#accesorios">Accesorios</Link></li>
          <li><Link to="/#maquillaje">Maquillaje</Link></li>
          <li><Link to="/#ofertas">Ofertas</Link></li>
          {usuario && (
            <>
              <li className="sep"></li>
              <li><NavLink to="/panel/productos" className={cls}>Productos</NavLink></li>
              <li><NavLink to="/panel/estadisticas" className={cls}>Estadísticas</NavLink></li>
              {usuario.rol === 'admin' && <li><NavLink to="/panel/logs" className={cls}>Logs</NavLink></li>}
            </>
          )}
        </ul>

        <div className="nav-auth">
          {usuario ? (
            <>
              <span className="user-chip"><i className="fa-regular fa-user"></i> {usuario.nombre.split(' ')[0]} · {usuario.rol}</span>
              <button className="btn btn-outline btn-sm" onClick={salir}>Salir</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">Ingresar</Link>
              <Link to="/registro" className="btn btn-sm">Registrarse</Link>
            </>
          )}
        </div>
      </nav>

      <div className="nav-icons">
        <Link to="/carrito" className="cart-icon" title="Carrito" aria-label="Carrito">
          <i className="fa-solid fa-bag-shopping"></i>
          <span className="badge">{cantidad}</span>
        </Link>
      </div>
    </header>
  );
}
