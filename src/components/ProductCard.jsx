import { Link } from 'react-router-dom'
import { ChevronRight, ArrowLeftRight, ShoppingCart } from 'lucide-react'
import ProductArt from './ProductArt'
import { Badge, Tooltip } from './ui'
import { formatPrice, getCategory } from '../data/products'
import { useStore } from '../store/StoreContext'

/* Card de producto: imagen, categoría, nombre, precio y acciones */
export default function ProductCard({ product: p }) {
  const { addToCart, toggleCompare, compare } = useStore()
  const inCompare = compare.includes(p.id)
  return (
    <article className="card product-card">
      <Link to={'/producto/' + p.id} className="pc-media" aria-label={'Ver ' + p.name}>
        <ProductArt product={p} />
        <span className="pc-badges">{p.badges.map((b) => <Badge key={b}>{b}</Badge>)}{p.stock === 0 && <Badge>Agotado</Badge>}</span>
      </Link>
      <div className="pc-body">
        <p className="eyebrow">{getCategory(p.category).name} · {p.brand}</p>
        <h3 className="pc-name"><Link to={'/producto/' + p.id}>{p.name}</Link></h3>
        <p className="pc-price">{formatPrice(p.price)}{p.oldPrice && <s>{formatPrice(p.oldPrice)}</s>}</p>
        <div className="pc-actions">
          <button className="btn btn-primary btn-sm" onClick={() => addToCart(p.id)} disabled={p.stock === 0}>
            <ShoppingCart size={16} aria-hidden="true" />{p.stock === 0 ? 'Agotado' : 'Agregar'}
          </button>
          <Tooltip text={inCompare ? 'Quitar de la comparación' : 'Comparar (hasta 3 productos)'}>
            <button className={'icon-btn outline' + (inCompare ? ' active' : '')} aria-pressed={inCompare} aria-label={(inCompare ? 'Quitar ' : 'Comparar ') + p.name} onClick={() => toggleCompare(p.id)}>
              <ArrowLeftRight size={18} />
            </button>
          </Tooltip>
        </div>
        <Link to={'/producto/' + p.id} className="link-more">Ver detalles <ChevronRight size={16} aria-hidden="true" /></Link>
      </div>
    </article>
  )
}
