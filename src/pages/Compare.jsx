import { Link } from 'react-router-dom'
import { ArrowLeftRight, Plus, X, ShoppingCart } from 'lucide-react'
import ProductArt from '../components/ProductArt'
import { Breadcrumbs, EmptyState, Alert } from '../components/ui'
import { formatPrice, getProduct } from '../data/products'
import { useStore } from '../store/StoreContext'

/* Tabla comparativa (hasta 3 productos) */
export default function Compare() {
  const { compare, toggleCompare, addToCart, dispatch } = useStore()
  const items = compare.map(getProduct).filter(Boolean)
  const keys = [...new Set(items.flatMap((p) => Object.keys(p.specs)))]
  const minPrice = Math.min(...items.map((p) => p.price))
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: 'Inicio', to: '/' }, { label: 'Comparar' }]} />
      <div className="page-head">
        <div><h1>Compara productos</h1><p className="muted">Revisa las diferencias clave y elige la mejor alternativa.</p></div>
        {items.length > 0 && <button className="link-btn" onClick={() => dispatch({ type: 'clearCompare' })}>Quitar todos</button>}
      </div>
      {items.length === 0 ? (
        <EmptyState icon={ArrowLeftRight} title="Aún no hay productos para comparar" text="Usa el botón «Comparar» en el catálogo o en la ficha de un producto. Puedes comparar hasta 3."
          action={<Link to="/catalogo" className="btn btn-primary">Ir al catálogo</Link>} />
      ) : (
        <>
          {items.length < 3 && <Alert kind="info">Puedes agregar {3 - items.length} producto{items.length === 2 ? '' : 's'} más a la comparación.</Alert>}
          <div className="table-scroll">
            <table className="compare-table">
              <caption className="sr-only">Comparación de productos</caption>
              <thead>
                <tr>
                  <th scope="col" className="cmp-corner">Hasta 3 productos</th>
                  {items.map((p) => (
                    <th scope="col" key={p.id}>
                      <div className="cmp-head">
                        <button className="icon-btn sm cmp-x" aria-label={'Quitar ' + p.name} onClick={() => toggleCompare(p.id)}><X size={16} /></button>
                        <Link to={'/producto/' + p.id}><ProductArt product={p} /></Link>
                        <Link to={'/producto/' + p.id} className="cmp-name">{p.name}</Link>
                        <span className="cmp-price">{formatPrice(p.price)}{p.price === minPrice && items.length > 1 && <span className="badge b-stock">Menor precio</span>}</span>
                        <button className="btn btn-primary btn-sm" disabled={p.stock === 0} onClick={() => addToCart(p.id)}><ShoppingCart size={16} /> Agregar</button>
                      </div>
                    </th>
                  ))}
                  {items.length < 3 && (
                    <th scope="col"><Link to="/catalogo" className="cmp-add"><Plus size={24} /><span>Agregar otro producto</span></Link></th>
                  )}
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Marca</th>{items.map((p) => <td key={p.id}>{p.brand}</td>)}{items.length < 3 && <td />}</tr>
                {keys.map((k) => (
                  <tr key={k}><th scope="row">{k}</th>{items.map((p) => <td key={p.id}>{p.specs[k] || '—'}</td>)}{items.length < 3 && <td />}</tr>
                ))}
                <tr><th scope="row">Garantía</th>{items.map((p) => <td key={p.id}>{p.warranty}</td>)}{items.length < 3 && <td />}</tr>
                <tr><th scope="row">Disponibilidad</th>{items.map((p) => <td key={p.id}>{p.stock > 0 ? 'En stock' : 'Agotado'}</td>)}{items.length < 3 && <td />}</tr>
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
