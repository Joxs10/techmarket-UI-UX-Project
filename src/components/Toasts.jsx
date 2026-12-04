import { Link } from 'react-router-dom'
import { CircleCheck, Info, TriangleAlert, X } from 'lucide-react'
import { useStore } from '../store/StoreContext'
const ICON = { success: CircleCheck, error: TriangleAlert, info: Info }
/* Toast: mensaje emergente de confirmación */
export default function Toasts() {
  const { toasts, dismiss } = useStore()
  return (
    <div className="toasts" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => { const I = ICON[t.kind]; return (
        <div key={t.id} className={'toast toast-' + t.kind} role={t.kind === 'error' ? 'alert' : 'status'}>
          <I size={18} aria-hidden="true" />
          <span>{t.message}</span>
          {t.action && <Link to={t.action.to} onClick={() => dismiss(t.id)} className="toast-link">{t.action.label}</Link>}
          <button className="icon-btn sm" aria-label="Cerrar notificación" onClick={() => dismiss(t.id)}><X size={16} /></button>
        </div>
      ) })}
    </div>
  )
}
