import { Link } from 'react-router-dom'
import { ShieldCheck, Truck, RotateCcw, Mail, Phone } from 'lucide-react'
import Logo from './Logo'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container trust">
        <div><Truck size={22} aria-hidden="true" /><span><strong>Envío gratis</strong> en Lima Metropolitana</span></div>
        <div><ShieldCheck size={22} aria-hidden="true" /><span><strong>Garantía oficial</strong> de 1 a 2 años</span></div>
        <div><RotateCcw size={22} aria-hidden="true" /><span><strong>Devoluciones</strong> hasta 30 días</span></div>
      </div>
      <div className="container footer-grid">
        <div>
          <Logo negative />
          <p className="muted-inv">Tecnología clara y confiable. Prototipo académico: las compras son simuladas.</p>
        </div>
        <div>
          <p className="f-title">Tienda</p>
          <Link to="/catalogo">Catálogo</Link><Link to="/comparar">Comparar productos</Link><Link to="/carrito">Carrito</Link>
        </div>
        <div>
          <p className="f-title">Ayuda</p>
          <span><Mail size={14} /> hola@techmarket.pe</span><span><Phone size={14} /> (01) 555-0100</span>
          <Link to="/sistema-de-diseno">Sistema de diseño</Link>
        </div>
      </div>
      <div className="container footer-legal">© 2026 TechMarket · Proyecto final de Diseño Gráfico y de Interfaces · Universidad Ricardo Palma</div>
    </footer>
  )
}
