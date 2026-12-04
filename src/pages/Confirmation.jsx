import { Link } from 'react-router-dom'
import { CircleCheck, Truck, PackageSearch } from 'lucide-react'
import { EmptyState } from '../components/ui'
import ProductArt from '../components/ProductArt'
import { formatPrice, getProduct } from '../data/products'
import { useStore } from '../store/StoreContext'

export default function Confirmation() {
  const { lastOrder: o } = useStore()
  if (!o) return <div className="container page"><EmptyState icon={PackageSearch} title="No hay un pedido reciente" text="Cuando registres un pedido, verás aquí su resumen." action={<Link className="btn btn-primary" to="/catalogo">Ir al catálogo</Link>} /></div>
  const d = new Date(o.date); const eta = new Date(d.getTime() + 3 * 864e5)
  const fmt = (x) => x.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })
  return (
    <div className="container page narrow">
      <div className="confirm-hero" role="status">
        <CircleCheck size={56} aria-hidden="true" />
        <h1>¡Pedido registrado!</h1>
        <p>Gracias, {o.customer.nombre.split(' ')[0]}. Enviamos la confirmación a <strong>{o.customer.correo}</strong>.</p>
        <p className="order-no">N.° de pedido <strong>{o.number}</strong></p>
      </div>
      <section className="card">
        <h2>Resumen de compra</h2>
        <ul className="mini-list">
          {o.items.map((i) => { const p = getProduct(i.id); return (
            <li key={i.id}>{p && <ProductArt product={p} />}<span>{i.name}<small>Cant. {i.qty}</small></span><strong>{formatPrice(i.qty * i.price)}</strong></li>
          ) })}
        </ul>
        <dl><div className="total"><dt>Total</dt><dd>{formatPrice(o.total)}</dd></div></dl>
        <div className="info-cards">
          <div><Truck size={20} aria-hidden="true" /><span><strong>Entrega estimada</strong> {o.customer.entrega === 'domicilio' ? fmt(eta) + ' · ' + o.customer.direccion + ', ' + o.customer.distrito : 'Recojo en tienda desde ' + fmt(eta)}</span></div>
        </div>
        <p className="muted sm">Pedido simulado con fines académicos. No se realizó ningún cobro.</p>
      </section>
      <div className="form-actions center-actions">
        <Link to="/catalogo" className="btn btn-primary btn-lg">Volver al catálogo</Link>
        <Link to="/" className="btn btn-secondary btn-lg">Ir al inicio</Link>
      </div>
    </div>
  )
}
