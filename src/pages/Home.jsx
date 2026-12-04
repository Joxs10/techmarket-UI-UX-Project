import { Link } from 'react-router-dom'
import { CAT_ICONS as Icons } from '../components/catIcons'
import { ChevronRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import ProductArt from '../components/ProductArt'
import { CATEGORIES, PRODUCTS, countByCategory, getProduct } from '../data/products'

export default function Home() {
  const featured = ['laptop-pro-14', 'smartphone-x', 'audifonos-air', 'monitor-ultra-27'].map(getProduct)
  const offers = PRODUCTS.filter((p) => p.oldPrice).slice(0, 4)
  return (
    <>
      {/* Banner principal */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge b-offer">Tecnología para todos</span>
            <h1>Equipa tu<br />mundo digital.</h1>
            <p>Explora equipos, compara alternativas y encuentra la tecnología que encaja contigo, con precios claros desde el primer clic.</p>
            <div className="hero-cta">
              <Link to="/catalogo" className="btn btn-primary btn-lg">Explorar catálogo <ChevronRight size={18} /></Link>
              <Link to="/comparar" className="btn btn-ghost-inv btn-lg">Comparar productos</Link>
            </div>
          </div>
          <div className="hero-art"><ProductArt product={getProduct('audifonos-air')} variant={3} /></div>
        </div>
      </section>

      {/* Categorías principales (cards de categoría) */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">Explora</p>
          <h2>Categorías</h2>
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => { const I = Icons[c.icon]; return (
              <Link key={c.id} to={'/catalogo?cat=' + c.id} className="card cat-card">
                <span className="cat-num">{String(i + 1).padStart(2, '0')}</span>
                <I size={28} aria-hidden="true" />
                <strong>{c.name}</strong>
                <small>{countByCategory(c.id)} productos</small>
              </Link>
            ) })}
          </div>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div><p className="eyebrow">Selección TechMarket</p><h2>Productos destacados</h2></div>
            <Link to="/catalogo" className="link-more">Ver todos <ChevronRight size={16} /></Link>
          </div>
          <div className="grid-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      {/* Sección de ofertas */}
      <section className="section">
        <div className="container">
          <div className="offer-banner">
            <div>
              <p className="eyebrow cyan">Oferta de la semana</p>
              <h2>Hasta 20% en accesorios</h2>
              <p>Unidades seleccionadas. Oferta por tiempo limitado.</p>
              <Link to="/catalogo?oferta=1" className="btn btn-cyan">Ver ofertas <ChevronRight size={18} /></Link>
            </div>
            <div className="offer-list">
              {offers.map((p) => (
                <Link key={p.id} to={'/producto/' + p.id} className="offer-item">
                  <ProductArt product={p} />
                  <span>{p.name}<small>-{Math.round((1 - p.price / p.oldPrice) * 100)}%</small></span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
