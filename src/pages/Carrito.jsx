import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';

const money = (n) => `$${Number(n).toFixed(2)}`;
const ENVIO = 5;

export default function Carrito() {
  const { items, cambiarCant, quitar, vaciar, subtotal } = useCart();
  const [ok, setOk] = useState(false);
  const total = items.length ? subtotal + ENVIO : 0;

  const finalizar = () => {
    vaciar();
    setOk(true);
  };

  if (ok)
    return (
      <div className="page narrow">
        <div className="alert success">¡Gracias por tu compra! (demostración, no se realizó ningún cobro real)</div>
        <Link to="/" className="btn">Seguir comprando</Link>
      </div>
    );

  return (
    <section className="page">
      <div className="section-title">
        <h2>Tu Carrito de Compras</h2>
        <p>Resumen de tu pedido</p>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <i className="fa-solid fa-bag-shopping"></i>
          <p>Tu carrito está vacío.</p>
          <Link to="/" className="btn">Ir a la tienda</Link>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {items.map((i) => (
              <div className="cart-item" key={i.id}>
                <img src={i.imagen} alt={i.nombre} />
                <div className="cart-item-details">
                  <h4>{i.nombre}</h4>
                  <p className="cart-item-price">{money(i.precio)}</p>
                </div>
                <div className="qty">
                  <button onClick={() => cambiarCant(i.id, i.cant - 1)} aria-label="Menos">−</button>
                  <span>{i.cant}</span>
                  <button onClick={() => cambiarCant(i.id, i.cant + 1)} aria-label="Más">+</button>
                </div>
                <button className="cart-remove-btn" onClick={() => quitar(i.id)} aria-label="Quitar">
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Resumen de Compra</h3>
            <div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="summary-row"><span>Envío</span><span>{money(ENVIO)}</span></div>
            <hr />
            <div className="summary-row total"><span>Total</span><span>{money(total)}</span></div>
            <button className="btn btn-block" onClick={finalizar}>Finalizar Compra</button>
          </div>
        </div>
      )}
    </section>
  );
}
