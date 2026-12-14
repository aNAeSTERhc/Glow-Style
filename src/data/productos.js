const U = (id, w = 500) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

// Catálogo público de la portada (igual que tu inicio.html)
export const CATALOGO = [
  { id: 1, nombre: 'Vestido Elegante Verano', categoria: 'Ropa', precio: 45, imagen: U('1515886657613-9f3515b0c78f'), tag: 'Nuevo' },
  { id: 2, nombre: 'Chaqueta Casual Chic', categoria: 'Ropa', precio: 65, imagen: U('1539109136881-3be0616acf4b') },
  { id: 3, nombre: 'Blusa Satinada', categoria: 'Ropa', precio: 32, precioAntes: 40, imagen: U('1551488831-00ddcb6c6bd3'), tag: '-20%', oferta: true },
  { id: 4, nombre: 'Collar Dorado Minimalista', categoria: 'Accesorios', precio: 22, imagen: U('1535632066927-ab7c9ab60908') },
  { id: 5, nombre: 'Bolso de Mano Elegante', categoria: 'Accesorios', precio: 55, imagen: U('1584917865442-de89df76afd3'), tag: 'Top Ventas' },
  { id: 6, nombre: 'Gafas de Sol Estilo Vintage', categoria: 'Accesorios', precio: 28, imagen: U('1511499767150-a48a237f0083') },
  { id: 7, nombre: 'Labial Mate Larga Duración', categoria: 'Maquillaje', precio: 18, imagen: U('1586495777744-4413f21062fa') },
  { id: 8, nombre: 'Paleta de Sombras Nude', categoria: 'Maquillaje', precio: 35, imagen: U('1512496015851-a90fb38ba796'), tag: 'Popular' },
  { id: 9, nombre: 'Base de Maquillaje Hidratante', categoria: 'Maquillaje', precio: 29, imagen: U('1631729371254-42c2892f0e6e') },
];

export const CATEGORIAS = [
  { nombre: 'Ropa', ancla: 'ropa', imagen: U('1483985988355-763728e1935b', 600) },
  { nombre: 'Accesorios', ancla: 'accesorios', imagen: U('1599643478518-a784e5dc4c8f', 600) },
  { nombre: 'Maquillaje', ancla: 'maquillaje', imagen: U('1522337360788-8b13dee7a37e', 600) },
];
