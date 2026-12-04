import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronDown, ChevronRight, Info, Minus, Plus, TriangleAlert, X, CircleCheck } from 'lucide-react'

/* 06 · Insignias */
const BADGE = { 'Nuevo': 'b-new', 'Más vendido': 'b-best', 'Oferta': 'b-offer', 'En stock': 'b-stock', 'Agotado': 'b-out' }
export const Badge = ({ children }) => <span className={'badge ' + (BADGE[children] || '')}>{children}</span>

/* 04 · Selector de cantidad (44 px, mínimo 1) */
export function QuantitySelector({ value, onChange, min = 1, max = 10, label = 'Cantidad' }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Disminuir cantidad"><Minus size={18} /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Aumentar cantidad"><Plus size={18} /></button>
    </div>
  )
}

/* 11 · Ruta de navegación (breadcrumbs) */
export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Ruta de navegación">
      <ol>
        {items.map((it, i) => (
          <li key={i}>
            {it.to && i < items.length - 1 ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
            {i < items.length - 1 && <ChevronRight size={14} aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* Tooltip */
export function Tooltip({ text, children }) {
  const id = useId()
  return (
    <span className="tip">
      <span aria-describedby={id} tabIndex={0} className="tip-target">{children}</span>
      <span role="tooltip" id={id} className="tip-box">{text}</span>
    </span>
  )
}

/* Acordeón */
export function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="accordion">
      {items.map((it, i) => (
        <div className={'acc-item' + (open === i ? ' open' : '')} key={i}>
          <h3>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {it.title}<ChevronDown size={18} aria-hidden="true" />
            </button>
          </h3>
          {open === i && <div className="acc-body">{it.content}</div>}
        </div>
      ))}
    </div>
  )
}

/* 13 · Pestañas */
export function Tabs({ tabs }) {
  const [active, setActive] = useState(0)
  const refs = useRef([])
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const n = (active + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
    setActive(n); refs.current[n]?.focus()
  }
  return (
    <div className="tabs">
      <div role="tablist" aria-label="Información del producto" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button key={t.label} ref={(el) => (refs.current[i] = el)} role="tab" id={'tab-' + i} aria-selected={active === i}
            aria-controls={'panel-' + i} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)}>{t.label}</button>
        ))}
      </div>
      <div role="tabpanel" id={'panel-' + active} aria-labelledby={'tab-' + active} className="tab-panel">{tabs[active].content}</div>
    </div>
  )
}

/* Modal de confirmación */
export function Modal({ open, title, children, onCancel, onConfirm, confirmLabel = 'Confirmar', danger }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    ref.current?.querySelector('button')?.focus()
    const onEsc = (e) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onEsc)
    return () => { window.removeEventListener('keydown', onEsc); prev?.focus?.() }
  }, [open, onCancel])
  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={ref} onClick={(e) => e.stopPropagation()}>
        <h2 id="modal-title">{title}</h2>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
          <button type="button" className={'btn ' + (danger ? 'btn-danger' : 'btn-primary')} onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}

/* Spinner de carga */
export const Spinner = ({ label = 'Cargando…', inline }) => (
  <span className={'spinner-wrap' + (inline ? ' inline' : '')} role="status" aria-live="polite">
    <span className="spinner" aria-hidden="true" />{label && <span>{label}</span>}
  </span>
)

/* 09 · Alertas */
const ALERT_ICON = { success: CircleCheck, error: TriangleAlert, info: Info }
export function Alert({ kind = 'info', children, onClose }) {
  const Icon = ALERT_ICON[kind]
  return (
    <div className={'alert alert-' + kind} role={kind === 'error' ? 'alert' : 'status'}>
      <Icon size={18} aria-hidden="true" /><div>{children}</div>
      {onClose && <button type="button" className="icon-btn sm" onClick={onClose} aria-label="Cerrar aviso"><X size={16} /></button>}
    </div>
  )
}

/* Estado vacío */
export const EmptyState = ({ icon: Icon, title, text, action }) => (
  <div className="empty">
    <span className="empty-icon"><Icon size={32} aria-hidden="true" /></span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
    {action}
  </div>
)

/* 10 · Pasos de compra (stepper) */
export function Stepper({ steps, current }) {
  return (
    <ol className="stepper" aria-label="Progreso de la compra">
      {steps.map((s, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : 'pending'
        return (
          <li key={s} className={state} aria-current={state === 'active' ? 'step' : undefined}>
            <span className="dot">{state === 'done' ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
            <span className="lbl">{s}</span>
          </li>
        )
      })}
    </ol>
  )
}

/* 02 · Campo de entrada (5 estados: predeterminado, foco, error, éxito, deshabilitado) */
export function Field({ label, name, value, onChange, onBlur, error, ok, help, type = 'text', placeholder, disabled, inputMode, maxLength, autoComplete, children }) {
  const id = 'f-' + name
  const desc = error ? id + '-err' : help || ok ? id + '-help' : undefined
  return (
    <div className={'field' + (error ? ' has-error' : ok ? ' has-ok' : '')}>
      <label htmlFor={id}>{label}</label>
      <div className="control">
        {children || (
          <input id={id} name={name} type={type} value={value} onChange={onChange} onBlur={onBlur} placeholder={placeholder}
            disabled={disabled} inputMode={inputMode} maxLength={maxLength} autoComplete={autoComplete}
            aria-invalid={!!error} aria-describedby={desc} />
        )}
        {error && <TriangleAlert className="f-icon err" size={18} aria-hidden="true" />}
        {!error && ok && <Check className="f-icon ok" size={18} aria-hidden="true" />}
      </div>
      {error ? <p className="f-msg err" id={id + '-err'}>{error}</p> : ok ? <p className="f-msg ok" id={id + '-help'}>{ok}</p> : help ? <p className="f-msg" id={id + '-help'}>{help}</p> : null}
    </div>
  )
}
