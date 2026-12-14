
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATALOGO, CATEGORIAS } from '../data/productos.js';
import { useCart } from '../context/CartContext.jsx';

const money = (n) => `$${Number(n).toFixed(2)}`;

function ProductCard({ p }) {
  const { agregar } = useCart();

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={p.imagen} alt={p.nombre} loading="lazy" />
        {p.tag && <span className={`tag ${p.oferta ? 'offer' : ''}`}>{p.tag}</span>}
      </div>
      <div className="product-info">
        <span className="category-name">{p.categoria}</span>
        <h4>{p.nombre}</h4>
        <p className="price">
          {money(p.precio)} {p.precioAntes && <span className="old-price">{money(p.precioAntes)}</span>}
        </p>
        <button className="btn-add-cart" onClick={() => agregar(p)}>
          <i className="fa-solid fa-cart-plus"></i> Agregar al Carrito
        </button>
      </div>
    </div>
  );
}

function Seccion({ id, titulo, sub, productos, claro }) {
  return (
    <section className={`products-section ${claro ? 'bg-light' : ''}`} id={id}>
      <div className="section-title">
        <h2>{titulo}</h2>
        <p>{sub}</p>
      </div>
      <div className="products-grid">
        {productos.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const el = document.getElementById(hash.slice(1));

    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [hash]);

  const por = (c) => CATALOGO.filter((p) => p.categoria === c);

  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="sub-title">Nueva Colección 2026</span>
          <h1>Descubre tu Estilo Único</h1>
          <p>Encuentra lo último en moda femenina, accesorios en tendencia y los mejores productos de belleza.</p>
          <Link to="/#ropa" className="btn">Ver Colección</Link>
        </div>
      </section>

      <section className="categories">
        <div className="section-title">
          <h2>Categorías Principales</h2>
          <p>Explora nuestras secciones exclusivas</p>
        </div>
        <div className="categories-grid">
          {CATEGORIAS.map((c) => (
            <div className="category-card" key={c.nombre}>
              <img src={c.imagen} alt={c.nombre} loading="lazy" />
              <div className="category-overlay">
                <h3>{c.nombre}</h3>
                <Link to={`/#${c.ancla}`} className="category-btn">Explorar</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Seccion id="ropa" titulo="Colección de Ropa" sub="Prendas diseñadas para destacar tu personalidad" productos={por('Ropa')} />
      <Seccion id="accesorios" titulo="Accesorios" sub="El toque final perfecto para tu outfit" productos={por('Accesorios')} claro />
      <Seccion id="maquillaje" titulo="Maquillaje & Cosméticos" sub="Realza tu belleza natural con nuestra selección" productos={por('Maquillaje')} />
      <Seccion id="ofertas" titulo="Ofertas" sub="Precios especiales por tiempo limitado" productos={CATALOGO.filter((p) => p.oferta)} claro />
    </>
  );
}
