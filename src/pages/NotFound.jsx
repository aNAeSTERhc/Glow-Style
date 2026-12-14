import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page narrow empty">
      <h2>404</h2>
      <p>La página que buscas no existe.</p>
      <Link to="/" className="btn">Volver al inicio</Link>
    </div>
  );
}
