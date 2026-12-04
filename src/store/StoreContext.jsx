import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { getProduct } from '../data/products'

const StoreContext = createContext(null)
const KEY = 'techmarket-store-v1'

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null } catch { return null }
}

const initial = { cart: [], compare: [], lastOrder: null }

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const found = state.cart.find((i) => i.id === action.id)
      const cart = found
        ? state.cart.map((i) => (i.id === action.id ? { ...i, qty: Math.min(i.qty + action.qty, 10) } : i))
        : [...state.cart, { id: action.id, qty: action.qty }]
      return { ...state, cart }
    }
    case 'setQty':
      return { ...state, cart: state.cart.map((i) => (i.id === action.id ? { ...i, qty: action.qty } : i)) }
    case 'remove':
      return { ...state, cart: state.cart.filter((i) => i.id !== action.id) }
    case 'toggleCompare': {
      const has = state.compare.includes(action.id)
      if (has) return { ...state, compare: state.compare.filter((c) => c !== action.id) }
      if (state.compare.length >= 3) return state
      return { ...state, compare: [...state.compare, action.id] }
    }
    case 'clearCompare':
      return { ...state, compare: [] }
    case 'placeOrder':
      return { ...state, lastOrder: action.order, cart: [] }
    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial, () => ({ ...initial, ...(load() || {}) }))
  const [toasts, setToasts] = useState([])
  const toastId = useRef(0)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* almacenamiento no disponible */ }
  }, [state])

  const notify = useCallback((message, kind = 'success', action) => {
    const id = ++toastId.current
    setToasts((t) => [...t, { id, message, kind, action }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800)
  }, [])
  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const value = useMemo(() => {
    const items = state.cart.map((i) => ({ ...i, product: getProduct(i.id) })).filter((i) => i.product)
    const count = items.reduce((s, i) => s + i.qty, 0)
    const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0)
    return {
      ...state, items, count, subtotal, toasts, dispatch, notify, dismiss,
      addToCart: (id, qty = 1) => {
        const p = getProduct(id)
        if (!p || p.stock === 0) { notify('No se pudo agregar el producto. Inténtalo de nuevo.', 'error'); return }
        dispatch({ type: 'add', id, qty })
        notify(`${p.name} agregado al carrito`, 'success', { label: 'Ver carrito', to: '/carrito' })
      },
      toggleCompare: (id) => {
        const p = getProduct(id)
        if (state.compare.includes(id)) { dispatch({ type: 'toggleCompare', id }); notify(`${p.name} quitado de la comparación`, 'info'); return }
        if (state.compare.length >= 3) { notify('Puedes comparar hasta 3 productos. Quita uno para agregar otro.', 'error'); return }
        dispatch({ type: 'toggleCompare', id })
        notify(`${p.name} agregado a la comparación`, 'info', { label: 'Comparar', to: '/comparar' })
      },
    }
  }, [state, toasts, notify, dismiss])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
