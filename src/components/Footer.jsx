import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3>GLOW &amp; STYLE</h3>
          <p>Tu tienda en línea favorita para lucir siempre a la moda con las mejores prendas, accesorios y maquillaje.</p>
        </div>
        <div className="footer-col">
          <h4>Enlaces Rápidos</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/#ropa">Ropa</Link></li>
            <li><Link to="/#accesorios">Accesorios</Link></li>
            <li><Link to="/#maquillaje">Maquillaje</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contacto</h4>
          <p><i className="fa-solid fa-envelope"></i> contacto@glowstyle.com</p>
          <p><i className="fa-solid fa-phone"></i> +591 70000000</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Glow &amp; Style. Proyecto Programación Web.</p>
      </div>
    </footer>
  );
}
