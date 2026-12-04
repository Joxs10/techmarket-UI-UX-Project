import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Toasts from './components/Toasts'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import Compare from './pages/Compare'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import DesignSystem from './pages/DesignSystem'
import NotFound from './pages/NotFound'

const TITLES = { '/': 'Inicio', '/catalogo': 'Catálogo', '/comparar': 'Comparar', '/carrito': 'Carrito', '/compra': 'Finalizar compra', '/confirmacion': 'Pedido registrado', '/sistema-de-diseno': 'Sistema de diseño' }

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = (TITLES[pathname] || 'Producto') + ' · TechMarket'
  }, [pathname])
  return (
    <>
      <a href="#main" className="skip">Saltar al contenido</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="/comparar" element={<Compare />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/compra" element={<Checkout />} />
          <Route path="/confirmacion" element={<Confirmation />} />
          <Route path="/sistema-de-diseno" element={<DesignSystem />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toasts />
    </>
  )
}
