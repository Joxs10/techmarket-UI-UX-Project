import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ShoppingCart, ArrowLeftRight, Truck, ShieldCheck, ChevronLeft, PackageX } from 'lucide-react'
import ProductArt from '../components/ProductArt'
import ProductCard from '../components/ProductCard'
import { Accordion, Badge, Breadcrumbs, EmptyState, QuantitySelector, Tabs, Tooltip } from '../components/ui'
import { PRODUCTS, formatPrice, getCategory, getProduct } from '../data/products'
import { useStore } from '../store/StoreContext'

export default function ProductDetail() {
  const { id } = useParams()
  const p = getProduct(id)
  const [img, setImg] = useState(0)
  const [qty, setQty] = useState(1)
  const { addToCart, toggleCompare, compare } = useStore()
  if (!p) return <div className="container page"><EmptyState icon={PackageX} title="Producto no encontrado" text="Puede que el enlace haya cambiado." action={<Link className="btn btn-primary" to="/catalogo">Ir al catálogo</Link>} /></div>
  const cat = getCategory(p.category)
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3)
  const inCompare = compare.includes(p.id)
  const stockLabel = p.stock === 0 ? 'Agotado' : 'En stock'

  return (
    <div className="container page">
      <Link to={'/catalogo?cat=' + p.category} className="back-link"><ChevronLeft size={16} /> Volver al catálogo</Link>
      <Breadcrumbs items={[{ label: 'Inicio', to: '/' }, { label: 'Catálogo', to: '/catalogo' }, { label: cat.name, to: '/catalogo?cat=' + cat.id }, { label: p.name }]} />
      <div className="detail">
        {/* Galería con miniaturas */}
        <div className="gallery">
          <div className="thumbs" role="tablist" aria-label="Imágenes del producto">
            {[0, 1, 2, 3].map((v) => (
              <button key={v} role="tab" aria-selected={img === v} aria-label={'Imagen ' + (v + 1)} className={'thumb' + (img === v ? ' on' : '')} onClick={() => setImg(v)}>
                <ProductArt product={p} variant={v} />
              </button>
            ))}
          </div>
          <div className="main-img"><ProductArt product={p} variant={img} /></div>
        </div>

        <div className="buybox">
          <p className="eyebrow">{cat.name} · {p.brand}</p>
          <h1 className="h3">{p.name}</h1>
          <div className="price-line">
            <span className="price-big">{formatPrice(p.price)}</span>
            {p.oldPrice && <s>{formatPrice(p.oldPrice)}</s>}
            <Badge>{stockLabel}</Badge>
            {p.badges.map((b) => <Badge key={b}>{b}</Badge>)}
          </div>
          <p className="lead">{p.desc}</p>
          <p className="label">Cantidad</p>
          <div className="buy-row">
            <QuantitySelector value={qty} onChange={setQty} max={Math.max(1, Math.min(10, p.stock))} />
            <button className="btn btn-primary btn-lg grow" onClick={() => addToCart(p.id, qty)} disabled={p.stock === 0}>
              <ShoppingCart size={18} /> {p.stock === 0 ? 'Agotado' : 'Agregar al carrito'}
            </button>
            <Tooltip text={inCompare ? 'Quitar de la comparación' : 'Compara hasta 3 productos'}>
              <button className={'btn btn-secondary btn-lg' + (inCompare ? ' active' : '')} aria-pressed={inCompare} onClick={() => toggleCompare(p.id)}>
                <ArrowLeftRight size={18} /> {inCompare ? 'En comparación' : 'Comparar'}
              </button>
            </Tooltip>
          </div>
          <div className="info-cards">
            <div><Truck size={20} aria-hidden="true" /><span><strong>Envío</strong> Entrega en 2 a 4 días hábiles</span></div>
            <div><ShieldCheck size={20} aria-hidden="true" /><span><strong>Garantía</strong> {p.warranty} incluidos</span></div>
          </div>
          <Accordion defaultOpen={-1} items={[
            { title: 'Envío y entrega', content: <p>Envío gratis en Lima Metropolitana. Para provincias, el costo se calcula en el paso de entrega.</p> },
            { title: 'Cambios y devoluciones', content: <p>Tienes hasta 30 días para devolver el producto en su empaque original.</p> },
          ]} />
        </div>
      </div>

      {/* Pestañas: Descripción · Especificaciones · Garantía */}
      <section className="section-tight">
        <Tabs tabs={[
          { label: 'Descripción', content: <p className="lead">{p.desc} Ideal para {cat.name.toLowerCase()} de uso diario, con la calidad de la marca {p.brand}.</p> },
          { label: 'Especificaciones', content: (
            <table className="spec-table"><caption className="sr-only">Especificaciones técnicas de {p.name}</caption>
              <tbody>{Object.entries({ Marca: p.brand, ...p.specs }).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
            </table>) },
          { label: 'Garantía', content: <p className="lead">Garantía oficial de {p.warranty} contra defectos de fábrica. Conserva tu comprobante del pedido simulado.</p> },
        ]} />
      </section>

      {related.length > 0 && (
        <section className="section-tight">
          <h2>Productos relacionados</h2>
          <div className="grid-3">{related.map((r) => <ProductCard key={r.id} product={r} />)}</div>
        </section>
      )}
    </div>
  )
}
