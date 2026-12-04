import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, SearchX, X, Search } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { Breadcrumbs, EmptyState, Spinner, Alert } from '../components/ui'
import { BRANDS, CATEGORIES, PRODUCTS, countByCategory, getCategory } from '../data/products'

const SORTS = [
  { id: 'relevantes', label: 'Más relevantes' },
  { id: 'menor', label: 'Menor precio' },
  { id: 'mayor', label: 'Mayor precio' },
  { id: 'recientes', label: 'Más recientes' },
]
const PER_PAGE = 9
const MAX = 6000

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const urlCat = params.get('cat')
  const onlyOffers = params.get('oferta') === '1'
  const [cats, setCats] = useState(urlCat ? [urlCat] : [])
  const [brands, setBrands] = useState([])
  const [min, setMin] = useState(0)
  const [max, setMax] = useState(MAX)
  const [applied, setApplied] = useState({ cats: urlCat ? [urlCat] : [], brands: [], min: 0, max: MAX })
  const [sort, setSort] = useState('relevantes')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [priceErr, setPriceErr] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [localQ, setLocalQ] = useState(q)

  useEffect(() => { const c = urlCat ? [urlCat] : []; setCats(c); setApplied((a) => ({ ...a, cats: c })); setPage(1) }, [urlCat])
  useEffect(() => { setLocalQ(q); setPage(1) }, [q])

  const apply = (next) => {
    const f = next || { cats, brands, min: Number(min), max: Number(max) }
    if (f.min > f.max) { setPriceErr('El precio mínimo no puede ser mayor que el máximo.'); return }
    setPriceErr('')
    setLoading(true); setFiltersOpen(false)
    setTimeout(() => { setApplied(f); setPage(1); setLoading(false) }, 450)
  }
  const clear = () => {
    setCats([]); setBrands([]); setMin(0); setMax(MAX); setPriceErr('')
    const p = new URLSearchParams(params); p.delete('cat'); p.delete('oferta'); p.delete('q'); setParams(p)
    apply({ cats: [], brands: [], min: 0, max: MAX })
  }
  const toggle = (list, set, v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

  const results = useMemo(() => {
    const t = q.toLowerCase()
    let r = PRODUCTS.filter((p) =>
      (!t || (p.name + ' ' + p.brand + ' ' + getCategory(p.category).name).toLowerCase().includes(t)) &&
      (applied.cats.length === 0 || applied.cats.includes(p.category)) &&
      (applied.brands.length === 0 || applied.brands.includes(p.brand)) &&
      p.price >= applied.min && p.price <= applied.max && (!onlyOffers || p.oldPrice))
    const s = { relevantes: (a, b) => b.relevance - a.relevance, menor: (a, b) => a.price - b.price, mayor: (a, b) => b.price - a.price, recientes: (a, b) => b.added - a.added }
    return [...r].sort(s[sort])
  }, [q, applied, sort, onlyOffers])

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const view = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const title = applied.cats.length === 1 ? getCategory(applied.cats[0]).name : 'Catálogo de productos'
  const crumbs = [{ label: 'Inicio', to: '/' }, { label: 'Catálogo', to: '/catalogo' }]
  if (applied.cats.length === 1) crumbs.push({ label: getCategory(applied.cats[0]).name })

  const submitLocal = (e) => { e.preventDefault(); const p = new URLSearchParams(params); localQ.trim() ? p.set('q', localQ.trim()) : p.delete('q'); setParams(p) }
  const chips = [...applied.cats.map((c) => ({ k: 'c' + c, label: getCategory(c).name, rm: () => { const n = applied.cats.filter((x) => x !== c); setCats(n); apply({ ...applied, cats: n }) } })),
    ...applied.brands.map((b) => ({ k: 'b' + b, label: b, rm: () => { const n = applied.brands.filter((x) => x !== b); setBrands(n); apply({ ...applied, brands: n }) } }))]

  return (
    <div className="container page">
      <Breadcrumbs items={crumbs} />
      <div className="page-head">
        <div>
          <h1>{title}</h1>
          <p className="muted">Encuentra y compara toda nuestra selección tecnológica.</p>
        </div>
        <form className="search search-local" role="search" onSubmit={submitLocal}>
          <Search size={18} aria-hidden="true" />
          <input type="search" placeholder="Buscar en catálogo…" aria-label="Buscar en catálogo" value={localQ} onChange={(e) => setLocalQ(e.target.value)} />
        </form>
      </div>

      {filtersOpen && <div className="filters-backdrop only-mobile-block" onClick={() => setFiltersOpen(false)} />}
      <div className="catalog">
        {/* Filtros por facetas */}
        <aside className={'filters' + (filtersOpen ? ' open' : '')} aria-label="Filtros">
          <div className="filters-head">
            <h2>Filtros</h2>
            <button type="button" className="link-btn" onClick={clear}>Limpiar</button>
            <button type="button" className="icon-btn only-mobile" aria-label="Cerrar filtros" onClick={() => setFiltersOpen(false)}><X size={20} /></button>
          </div>
          <fieldset>
            <legend>Categoría</legend>
            {CATEGORIES.map((c) => (
              <label key={c.id} className="check">
                <input type="checkbox" checked={cats.includes(c.id)} onChange={() => toggle(cats, setCats, c.id)} />
                <span className="box" aria-hidden="true" /> {c.name}<span className="cnt">{countByCategory(c.id)}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Marca</legend>
            {BRANDS.map((b) => (
              <label key={b} className="check">
                <input type="checkbox" checked={brands.includes(b)} onChange={() => toggle(brands, setBrands, b)} />
                <span className="box" aria-hidden="true" /> {b}<span className="cnt">{PRODUCTS.filter((p) => p.brand === b).length}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Rango de precio</legend>
            <input type="range" min="0" max={MAX} step="50" value={max} onChange={(e) => setMax(e.target.value)} aria-label="Precio máximo" className="range" />
            <div className="price-row">
              <label><span className="sr-only">Mínimo</span><span className="pre">S/</span><input type="number" min="0" value={min} onChange={(e) => setMin(e.target.value)} aria-label="Precio mínimo" /></label>
              <label><span className="sr-only">Máximo</span><span className="pre">S/</span><input type="number" min="0" value={max} onChange={(e) => setMax(e.target.value)} aria-label="Precio máximo" /></label>
            </div>
            {priceErr && <p className="f-msg err" role="alert">{priceErr}</p>}
          </fieldset>
          <button type="button" className="btn btn-primary btn-block" onClick={() => apply()}>Aplicar filtros</button>
        </aside>

        <section className="results" aria-label="Resultados">
          <div className="results-bar">
            <button type="button" className="btn btn-secondary btn-sm only-mobile" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={16} /> Filtros</button>
            <p><strong>{results.length}</strong> productos{q && <> para “{q}”</>}</p>
            {/* Menú desplegable de ordenamiento */}
            <label className="sort">
              <span className="sr-only">Ordenar por</span>
              <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1) }}>
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
          </div>
          {(chips.length > 0 || onlyOffers) && (
            <div className="chips">
              {onlyOffers && <span className="chip">Solo ofertas</span>}
              {chips.map((c) => <button key={c.k} type="button" className="chip" onClick={c.rm} aria-label={'Quitar filtro ' + c.label}>{c.label} <X size={14} /></button>)}
            </div>
          )}
          {onlyOffers && <Alert kind="info">Mostrando solo productos en oferta.</Alert>}

          {loading ? (
            <div className="loading-box"><Spinner label="Aplicando filtros…" /></div>
          ) : view.length === 0 ? (
            <EmptyState icon={SearchX} title="No encontramos resultados" text="Prueba quitando algunos filtros o buscando con otras palabras."
              action={<button className="btn btn-primary" onClick={clear}>Limpiar filtros</button>} />
          ) : (
            <div className="grid-3">{view.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          )}

          {/* Paginación */}
          {!loading && pages > 1 && (
            <nav className="pagination" aria-label="Paginación">
              <button type="button" className="pg-btn" disabled={page === 1} onClick={() => { setPage(page - 1); window.scrollTo(0, 0) }}>Anterior</button>
              {Array.from({ length: pages }).map((_, i) => (
                <button key={i} type="button" className={'pg-num' + (page === i + 1 ? ' on' : '')} aria-current={page === i + 1 ? 'page' : undefined}
                  onClick={() => { setPage(i + 1); window.scrollTo(0, 0) }}>{i + 1}</button>
              ))}
              <button type="button" className="pg-btn" disabled={page === pages} onClick={() => { setPage(page + 1); window.scrollTo(0, 0) }}>Siguiente</button>
            </nav>
          )}
        </section>
      </div>
    </div>
  )
}
