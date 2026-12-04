import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Pencil } from 'lucide-react'
import ProductArt from '../components/ProductArt'
import { Alert, Field, Spinner, Stepper } from '../components/ui'
import { formatPrice } from '../data/products'
import { useStore } from '../store/StoreContext'

const STEPS = ['Datos', 'Entrega', 'Revisión']
const DISTRITOS = ['Barranco', 'Jesús María', 'La Molina', 'Lince', 'Los Olivos', 'Magdalena', 'Miraflores', 'Pueblo Libre', 'San Borja', 'San Isidro', 'San Miguel', 'Santiago de Surco', 'Surquillo']

// Validación en línea: mensajes claros, específicos y constructivos
const rules = {
  nombre: (v) => (v.trim().length < 3 ? 'Escribe tu nombre y apellidos (mínimo 3 letras).' : /\d/.test(v) ? 'El nombre no debe tener números.' : ''),
  correo: (v) => (!v.trim() ? 'Escribe tu correo electrónico.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Revisa el formato del correo. Ejemplo: nombre@correo.com' : ''),
  telefono: (v) => { const d = v.replace(/\D/g, ''); return !d ? 'Escribe tu celular.' : d.length !== 9 || d[0] !== '9' ? `El celular tiene 9 dígitos y empieza con 9 (llevas ${d.length}).` : '' },
  dni: (v) => { const d = v.replace(/\D/g, ''); return !d ? 'Escribe tu DNI.' : d.length !== 8 ? `El DNI tiene 8 dígitos (llevas ${d.length}).` : '' },
  direccion: (v) => (v.trim().length < 6 ? 'Escribe la dirección completa: calle, número y, si aplica, departamento.' : ''),
  distrito: (v) => (!v ? 'Elige tu distrito.' : ''),
}
const OK = { nombre: 'Nombre válido', correo: 'Correo válido', telefono: 'Celular válido', dni: 'DNI válido', direccion: 'Dirección registrada', distrito: 'Distrito seleccionado' }

export default function Checkout() {
  const { items, subtotal, dispatch } = useStore()
  const nav = useNavigate()
  const [step, setStep] = useState(0)
  const [f, setF] = useState({ nombre: '', correo: '', telefono: '', dni: '', direccion: '', distrito: '', referencia: '', entrega: 'domicilio' })
  const [touched, setTouched] = useState({})
  const [sending, setSending] = useState(false)
  useEffect(() => { window.scrollTo(0, 0) }, [step])
  useEffect(() => { if (items.length === 0 && !sending) nav('/carrito', { replace: true }) }, [items.length, sending, nav])

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const blur = (k) => () => setTouched({ ...touched, [k]: true })
  const err = (k) => (touched[k] ? rules[k](f[k]) : '')
  const ok = (k) => (touched[k] && !rules[k](f[k]) ? OK[k] : '')
  const stepFields = [['nombre', 'correo', 'telefono', 'dni'], f.entrega === 'domicilio' ? ['direccion', 'distrito'] : [], []]
  const next = () => {
    const ks = stepFields[step]
    setTouched((t) => ({ ...t, ...Object.fromEntries(ks.map((k) => [k, true])) }))
    const bad = ks.find((k) => rules[k](f[k]))
    if (bad) { document.getElementById('f-' + bad)?.focus(); return }
    setStep(step + 1)
  }
  const place = () => {
    setSending(true)
    setTimeout(() => {
      const order = { number: 'TM-' + Math.floor(100000 + Math.random() * 900000), date: new Date().toISOString(), items: items.map((i) => ({ id: i.id, name: i.product.name, qty: i.qty, price: i.product.price })), total: subtotal, customer: { ...f } }
      dispatch({ type: 'placeOrder', order })
      nav('/confirmacion', { replace: true })
    }, 1200)
  }

  return (
    <div className="container page narrow-wide">
      <h1 className="center">Finalizar compra</h1>
      <Stepper steps={STEPS} current={step} />
      <div className="checkout">
        <section className="card form-card" aria-labelledby="step-title">
          {step === 0 && (
            <form onSubmit={(e) => { e.preventDefault(); next() }} noValidate>
              <h2 id="step-title">Datos personales</h2>
              <p className="muted sm">Paso 1 de 3 · Usaremos estos datos solo para tu pedido.</p>
              <div className="form-grid">
                <Field label="Nombre completo" name="nombre" value={f.nombre} onChange={set('nombre')} onBlur={blur('nombre')} error={err('nombre')} ok={ok('nombre')} placeholder="Nombre y apellidos" autoComplete="name" />
                <Field label="Correo electrónico" name="correo" type="email" value={f.correo} onChange={set('correo')} onBlur={blur('correo')} error={err('correo')} ok={ok('correo')} placeholder="nombre@correo.com" autoComplete="email" help="Te enviaremos la confirmación." />
                <Field label="Teléfono" name="telefono" type="tel" inputMode="numeric" maxLength={11} value={f.telefono} onChange={set('telefono')} onBlur={blur('telefono')} error={err('telefono')} ok={ok('telefono')} placeholder="999 999 999" autoComplete="tel-national" />
                <Field label="DNI" name="dni" inputMode="numeric" maxLength={8} value={f.dni} onChange={(e) => setF({ ...f, dni: e.target.value.replace(/\D/g, '') })} onBlur={blur('dni')} error={err('dni')} ok={ok('dni')} placeholder="8 dígitos" />
              </div>
              <div className="form-actions">
                <Link to="/carrito" className="btn btn-secondary"><ChevronLeft size={18} /> Atrás</Link>
                <button className="btn btn-primary">Continuar <ChevronRight size={18} /></button>
              </div>
            </form>
          )}
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); next() }} noValidate>
              <h2 id="step-title">Datos de entrega</h2>
              <p className="muted sm">Paso 2 de 3 · Elige cómo quieres recibir tu pedido.</p>
              <fieldset className="radio-group">
                <legend className="label">Tipo de entrega</legend>
                <label className="radio"><input type="radio" name="entrega" value="domicilio" checked={f.entrega === 'domicilio'} onChange={set('entrega')} /><span className="dot-r" aria-hidden="true" /> Entrega a domicilio <small>Gratis · 2 a 4 días</small></label>
                <label className="radio"><input type="radio" name="entrega" value="tienda" checked={f.entrega === 'tienda'} onChange={set('entrega')} /><span className="dot-r" aria-hidden="true" /> Recojo en tienda <small>Gratis · Av. Arequipa 2450, Lince</small></label>
              </fieldset>
              {f.entrega === 'domicilio' ? (
                <div className="form-grid one">
                  <Field label="Dirección de entrega" name="direccion" value={f.direccion} onChange={set('direccion')} onBlur={blur('direccion')} error={err('direccion')} ok={ok('direccion')} placeholder="Av. Arequipa 2450, departamento 301" autoComplete="street-address" />
                  <Field label="Distrito" name="distrito" error={err('distrito')} ok={ok('distrito')}>
                    <select id="f-distrito" value={f.distrito} onChange={set('distrito')} onBlur={blur('distrito')} aria-invalid={!!err('distrito')}>
                      <option value="">Selecciona tu distrito</option>
                      {DISTRITOS.map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </Field>
                  <Field label="Referencia (opcional)" name="referencia" value={f.referencia} onChange={set('referencia')} placeholder="Frente al parque, edificio gris" />
                </div>
              ) : <Alert kind="info">Te avisaremos por correo cuando tu pedido esté listo para recoger.</Alert>}
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setStep(0)}><ChevronLeft size={18} /> Atrás</button>
                <button className="btn btn-primary">Continuar <ChevronRight size={18} /></button>
              </div>
            </form>
          )}
          {step === 2 && (
            <div>
              <h2 id="step-title">Revisa tu pedido</h2>
              <p className="muted sm">Paso 3 de 3 · Confirma que todo esté correcto.</p>
              <div className="review-box">
                <div className="review-head"><p className="eyebrow">Contacto</p><button className="link-btn" onClick={() => setStep(0)}><Pencil size={14} /> Editar</button></div>
                <p>{f.nombre} · {f.correo} · +51 {f.telefono} · DNI {f.dni}</p>
              </div>
              <div className="review-box">
                <div className="review-head"><p className="eyebrow">Entrega</p><button className="link-btn" onClick={() => setStep(1)}><Pencil size={14} /> Editar</button></div>
                <p>{f.entrega === 'domicilio' ? `${f.direccion} · ${f.distrito}, Lima, Perú${f.referencia ? ' · ' + f.referencia : ''}` : 'Recojo en tienda · Av. Arequipa 2450, Lince'}</p>
              </div>
              <Alert kind="info">Esta es una compra simulada. No se solicitarán datos de pago.</Alert>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)} disabled={sending}><ChevronLeft size={18} /> Atrás</button>
                <button type="button" className={"btn btn-primary" + (sending ? " loading" : "")} onClick={place} disabled={sending} aria-busy={sending}>
                  {sending ? <Spinner inline label="Registrando…" /> : <>Registrar pedido <ChevronRight size={18} /></>}
                </button>
              </div>
            </div>
          )}
        </section>
        <aside className="card summary mini" aria-label="Tu pedido">
          <h2>Tu pedido</h2>
          <ul className="mini-list">
            {items.map((i) => (
              <li key={i.id}><ProductArt product={i.product} /><span>{i.product.name}<small>Cant. {i.qty}</small></span><strong>{formatPrice(i.qty * i.product.price)}</strong></li>
            ))}
          </ul>
          <dl><div><dt>Envío</dt><dd className="ok-text">Gratis</dd></div><div className="total"><dt>Total</dt><dd>{formatPrice(subtotal)}</dd></div></dl>
        </aside>
      </div>
    </div>
  )
}
