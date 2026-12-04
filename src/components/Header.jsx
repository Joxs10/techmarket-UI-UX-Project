import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { CAT_ICONS as Icons } from './catIcons'
import { Search, ShoppingCart, Menu, X, ChevronDown, ChevronRight, ArrowLeftRight } from 'lucide-react'
import Logo from './Logo'
import { CATEGORIES, PRODUCTS, countByCategory, formatPrice } from '../data/products'
import { useStore } from '../store/StoreContext'

/* 07 · Barra de búsqueda con autocompletado */
function SearchBox({ onDone, autoFocus }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(-1)
  const nav = useNavigate()
  const box = useRef(null)
  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (t.length < 2) return []
    return PRODUCTS.filter((p) => (p.name + ' ' + p.brand + ' ' + p.category).toLowerCase().includes(t)).slice(0, 6)
  }, [q])
  useEffect(() => {
    const close = (e) => box.current && !box.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])
  const go = (to) => { setOpen(false); setQ(''); onDone?.(); nav(to) }
  const submit = (e) => {
    e.preventDefault()
    if (hi >= 0 && results[hi]) return go('/producto/' + results[hi].id)
    if (q.trim()) go('/catalogo?q=' + encodeURIComponent(q.trim()))
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(h + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(h - 1, -1)) }
    if (e.key === 'Escape') setOpen(false)
  }
  return (
    <form className="search" role="search" onSubmit={submit} ref={box}>
      <Search size={18} aria-hidden="true" />
      <input type="search" placeholder="Buscar productos…" aria-label="Buscar productos" value={q} autoFocus={autoFocus}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setHi(-1) }} onFocus={() => setOpen(true)} onKeyDown={onKey}
        role="combobox" aria-expanded={open && results.length > 0} aria-controls="search-list" aria-autocomplete="list" />
      {q && <button type="button" className="icon-btn sm" aria-label="Borrar búsqueda" onClick={() => setQ('')}><X size={16} /></button>}
      {open && q.trim().length >= 2 && (
        <ul className="suggest" id="search-list" role="listbox">
          {results.length === 0 && <li className="none">Sin coincidencias para “{q}”</li>}
          {results.map((p, i) => (
            <li key={p.id} role="option" aria-selected={hi === i} className={hi === i ? 'hi' : ''} onMouseDown={() => go('/producto/' + p.id)}>
              <Search size={14} aria-hidden="true" /><span className="s-name">{p.name}</span><span className="s-price">{formatPrice(p.price)}</span>
            </li>
          ))}
          {results.length > 0 && <li className="all" onMouseDown={() => go('/catalogo?q=' + encodeURIComponent(q.trim()))}>Ver todos los resultados <ChevronRight size={14} /></li>}
        </ul>
      )}
    </form>
  )
}

export default function Header() {
  const { count, compare } = useStore()
  const [mega, setMega] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const loc = useLocation()
  useEffect(() => { setMega(false); setDrawer(false) }, [loc.pathname, loc.search])
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : '' }, [drawer])
  const badge = count > 9 ? '9+' : count

  return (
    <header className="header">
      <div className="container header-row">
        <button className="icon-btn burger" aria-label="Abrir menú" aria-expanded={drawer} onClick={() => setDrawer(true)}><Menu size={22} /></button>
        <Logo />
        <nav className="main-nav" aria-label="Menú principal">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
          <div className="mega-wrap" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
            <button type="button" className={'nav-btn' + (mega ? ' on' : '')} aria-expanded={mega} aria-controls="mega" onClick={() => setMega((m) => !m)}>
              Categorías <ChevronDown size={16} aria-hidden="true" />
            </button>
            {mega && (
              <div className="mega" id="mega">
                <p className="eyebrow">Todas las categorías</p>
                <div className="mega-grid">
                  {CATEGORIES.map((c) => {
                    const I = Icons[c.icon]
                    return (
                      <Link key={c.id} to={'/catalogo?cat=' + c.id} className="mega-item">
                        <I size={22} aria-hidden="true" /><strong>{c.name}</strong><small>{countByCategory(c.id)} productos</small>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
          <NavLink to="/comparar">Comparar{compare.length > 0 && <span className="pill">{compare.length}</span>}</NavLink>
        </nav>
        <div className="header-search"><SearchBox /></div>
        <Link to="/carrito" className="icon-btn cart-btn" aria-label={`Carrito, ${count} productos`}>
          <ShoppingCart size={22} />
          {count > 0 && <span className="count" key={count}>{badge}</span>}
        </Link>
      </div>
      <div className="container mobile-search"><SearchBox /></div>

      {/* 07 · Menú hamburguesa (móvil) */}
      {drawer && (
        <div className="drawer-backdrop" onClick={() => setDrawer(false)}>
          <aside className="drawer" aria-label="Menú" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <span className="drawer-title">Menú</span>
              <button className="icon-btn" aria-label="Cerrar menú" onClick={() => setDrawer(false)}><X size={22} /></button>
            </div>
            <nav className="drawer-nav">
              <NavLink to="/" end>Inicio</NavLink>
              <NavLink to="/catalogo">Catálogo</NavLink>
              <NavLink to="/comparar"><ArrowLeftRight size={16} /> Comparar ({compare.length})</NavLink>
              <NavLink to="/carrito"><ShoppingCart size={16} /> Carrito ({count})</NavLink>
            </nav>
            <p className="eyebrow">Categorías</p>
            <nav className="drawer-cats">
              {CATEGORIES.map((c) => { const I = Icons[c.icon]; return (
                <Link key={c.id} to={'/catalogo?cat=' + c.id}><I size={18} aria-hidden="true" /> {c.name}<ChevronRight size={16} className="end" /></Link>
              ) })}
            </nav>
          </aside>
        </div>
      )}
    </header>
  )
}
