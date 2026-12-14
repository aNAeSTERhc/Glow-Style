import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('gs_carrito')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('gs_carrito', JSON.stringify(items));
  }, [items]);

  const agregar = (p) =>
    setItems((prev) => {
      const ya = prev.find((i) => i.id === p.id);
      if (ya) return prev.map((i) => (i.id === p.id ? { ...i, cant: i.cant + 1 } : i));
      return [...prev, { id: p.id, nombre: p.nombre, precio: p.precio, imagen: p.imagen, cant: 1 }];
    });
  const cambiarCant = (id, cant) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, cant: Math.max(1, Math.min(99, cant)) } : i)));
  const quitar = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const vaciar = () => setItems([]);

  const cantidad = items.reduce((s, i) => s + i.cant, 0);
  const subtotal = items.reduce((s, i) => s + i.cant * i.precio, 0);

  return (
    <CartContext.Provider value={{ items, agregar, cambiarCant, quitar, vaciar, cantidad, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}
