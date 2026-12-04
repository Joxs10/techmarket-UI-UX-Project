import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductArt from '../components/ProductArt'
import { Breadcrumbs, EmptyState, Modal, QuantitySelector } from '../components/ui'
import { formatPrice, getCategory } from '../data/products'
import { useStore } from '../store/StoreContext'

export default function Cart() {
  const { items, subtotal, count, dispatch, notify } = useStore()
  const [toRemove, setToRemove] = useState(null)
  const nav = useNavigate()
  const confirmRemove = () => { dispatch({ type: 'remove', id: toRemove.id }); notify(`${toRemove.product.name} eliminado del carrito`, 'info'); setToRemove(null) }

  if (items.length === 0) return (
    <div className="container page">
      <Breadcrumbs items={[{ label: 'Inicio', to: '/' }, { label: 'Carrito' }]} />
      <EmptyState icon={ShoppingCart} title="Tu carrito está vacío" text="Explora el catálogo y agrega los productos que te interesan."
        action={<Link to="/catalogo" className="btn btn-primary">Ir al catálogo</Link>} />
    </div>
  )

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: 'Inicio', to: '/' }, { label: 'Carrito' }]} />
      <h1>Tu carrito</h1>
      <p className="muted">{count} producto{count === 1 ? '' : 's'} seleccionado{count === 1 ? '' : 's'}</p>
      <div className="cart-layout">
        <section aria-label="Productos del carrito">
          <ul className="cart-list">
            {items.map((i) => (
              <li key={i.id} className="cart-item">
                <Link to={'/producto/' + i.id} className="ci-img"><ProductArt product={i.product} /></Link>
                <div className="ci-info">
                  <p className="eyebrow">{getCategory(i.product.category).name}</p>
                  <Link to={'/producto/' + i.id} className="ci-name">{i.product.name}</Link>
                  <p className="muted sm">{i.product.brand} · En stock · {formatPrice(i.product.price)} c/u</p>
                  <button className="link-btn danger" onClick={() => setToRemove(i)}><Trash2 size={15} /> Eliminar</button>
                </div>
                <div className="ci-right">
                  <strong className="ci-total">{formatPrice(i.qty * i.product.price)}</strong>
                  <QuantitySelector value={i.qty} max={Math.max(1, Math.min(10, i.product.stock))} onChange={(q) => dispatch({ type: 'setQty', id: i.id, qty: q })} label={'Cantidad de ' + i.product.name} />
                </div>
              </li>
            ))}
          </ul>
          <Link to="/catalogo" className="back-link"><ChevronLeft size={16} /> Seguir comprando</Link>
        </section>
        <aside className="summary card" aria-label="Resumen del pedido">
          <h2>Resumen del pedido</h2>
          <dl>
            <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div><dt>Envío</dt><dd className="ok-text">Gratis</dd></div>
            <div><dt>Impuestos</dt><dd>IGV incluido</dd></div>
            <div className="total"><dt>Total</dt><dd>{formatPrice(subtotal)}</dd></div>
          </dl>
          <button className="btn btn-primary btn-block btn-lg" onClick={() => nav('/compra')}>Continuar compra <ChevronRight size={18} /></button>
          <p className="muted sm center">Compra simulada. No se realizará ningún cargo.</p>
        </aside>
      </div>
      <Modal open={!!toRemove} title="¿Eliminar producto?" onCancel={() => setToRemove(null)} onConfirm={confirmRemove} confirmLabel="Eliminar" danger>
        <p>Se quitará <strong>{toRemove?.product.name}</strong> de tu carrito.</p>
      </Modal>
    </div>
  )
}
