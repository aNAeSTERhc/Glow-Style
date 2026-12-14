import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Carrito from './pages/Carrito.jsx';
import Login from './pages/Login.jsx';
import Registro from './pages/Registro.jsx';
import Olvide from './pages/Olvide.jsx';
import Restablecer from './pages/Restablecer.jsx';
import Productos from './pages/Productos.jsx';
import ProductoForm from './pages/ProductoForm.jsx';
import Estadisticas from './pages/Estadisticas.jsx';
import Logs from './pages/Logs.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {/* Públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/olvide" element={<Olvide />} />
          <Route path="/restablecer" element={<Restablecer />} />

          {/* Privadas (requieren sesión) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/panel/productos" element={<Productos />} />
            <Route path="/panel/productos/nuevo" element={<ProductoForm />} />
            <Route path="/panel/productos/:id/editar" element={<ProductoForm />} />
            <Route path="/panel/estadisticas" element={<Estadisticas />} />
          </Route>

          {/* Solo administrador */}
          <Route element={<ProtectedRoute roles={['admin']} />}>
            <Route path="/panel/logs" element={<Logs />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
