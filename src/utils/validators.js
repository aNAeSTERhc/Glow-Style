// Validaciones reutilizables de los formularios (mismas reglas que el backend)
export const emailOk = (e = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

export function fortaleza(pw = '') {
  let p = 0;
  if (pw.length >= 8) p++;
  if (pw.length >= 12) p++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) p++;
  if (/\d/.test(pw)) p++;
  if (/[^A-Za-z0-9]/.test(pw)) p++;
  if (pw.length < 8 || p <= 2) return 'debil';
  if (p <= 4) return 'intermedia';
  return 'fuerte';
}

export const urlOk = (u = '') => {
  try {
    const x = new URL(u);
    return x.protocol === 'http:' || x.protocol === 'https:';
  } catch {
    return false;
  }
};

export const hayErrores = (errores) => Object.values(errores).some(Boolean);

export function validarLogin({ email, password, captcha }) {
  const e = {};
  if (!email.trim()) e.email = 'El correo es obligatorio';
  else if (!emailOk(email)) e.email = 'Escribe un correo válido (ej. nombre@correo.com)';
  if (!password) e.password = 'La contraseña es obligatoria';
  if (!captcha.trim()) e.captcha = 'Escribe el texto de la imagen';
  else if (captcha.trim().length < 4) e.captcha = 'El CAPTCHA tiene al menos 4 caracteres';
  return e;
}

export function validarRegistro({ nombre, email, password, confirmar }) {
  const e = {};
  if (nombre.trim().length < 3) e.nombre = 'El nombre debe tener al menos 3 caracteres';
  else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü' .-]+$/.test(nombre.trim())) e.nombre = 'El nombre solo puede tener letras y espacios';
  if (!emailOk(email)) e.email = 'Escribe un correo válido';
  if (password.length < 8) e.password = 'Mínimo 8 caracteres';
  else if (fortaleza(password) === 'debil')
    e.password = 'Contraseña débil: combina mayúsculas, minúsculas, números y símbolos';
  if (!confirmar) e.confirmar = 'Confirma tu contraseña';
  else if (confirmar !== password) e.confirmar = 'Las contraseñas no coinciden';
  return e;
}

export function validarProducto({ nombre, categoria, precio, stock, imagen }) {
  const e = {};
  if (nombre.trim().length < 3) e.nombre = 'El nombre debe tener al menos 3 caracteres';
  if (!['Ropa', 'Accesorios', 'Maquillaje'].includes(categoria)) e.categoria = 'Elige una categoría';
  if (precio === '' || isNaN(precio) || Number(precio) <= 0) e.precio = 'El precio debe ser mayor a 0';
  if (stock === '' || !Number.isInteger(Number(stock)) || Number(stock) < 0)
    e.stock = 'El stock debe ser un número entero mayor o igual a 0';
  if (imagen.trim() && !urlOk(imagen.trim())) e.imagen = 'La imagen debe ser una URL válida (http/https)';
  return e;
}
