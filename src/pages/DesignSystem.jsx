import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { Alert, Badge, Breadcrumbs, QuantitySelector, Spinner, Stepper, Tooltip } from '../components/ui'

const COLORS = [
  ['Azul confianza', '#1D4ED8', 'Primario: botones, enlaces, estados activos'], ['Azul noche', '#0B1B3B', 'Títulos, texto, encabezado, fondos oscuros'],
  ['Cian tecnológico', '#22D3EE', 'Acento: insignias de oferta y detalles'], ['Hover primario', '#1E40AF', 'Respuesta al pasar el cursor'],
  ['Blanco', '#FFFFFF', 'Fondo general y tarjetas'], ['Gris muy claro', '#F1F5F9', 'Secciones y áreas de resumen'],
  ['Gris borde', '#CBD5E1', 'Divisores y bordes'], ['Gris texto', '#475569', 'Texto secundario'],
  ['Éxito', '#15803D', 'Confirmaciones'], ['Error', '#B91C1C', 'Validación y advertencias'],
]
const PATTERNS = {
  'Navegación (7)': ['Menú principal fijo', 'Breadcrumbs', 'Mega menú de categorías', 'Pestañas', 'Stepper de compra', 'Paginación', 'Menú hamburguesa (móvil)'],
  'Entrada (6)': ['Formulario por pasos', 'Validación en línea', 'Autocompletado de búsqueda', 'Filtros por facetas', 'Menú de ordenamiento', 'Selector de cantidad'],
  'Información (6)': ['Cards de producto y categoría', 'Tabla comparativa', 'Acordeones', 'Tooltips', 'Insignias', 'Galería con miniaturas'],
  'Feedback (8)': ['Toast de confirmación', 'Contador del carrito', 'Modal de confirmación', 'Spinner de carga', 'Errores en línea', 'Aviso de compra simulada', 'Estados vacíos', 'Estados de interacción'],
}

/* Referencia viva del sistema de diseño definido en el Capítulo IV del informe */
export default function DesignSystem() {
  const [q, setQ] = useState(1)
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: 'Inicio', to: '/' }, { label: 'Sistema de diseño' }]} />
      <h1>Sistema de diseño</h1>
      <p className="muted">Identidad “tecnología clara y confiable”: tokens, componentes y patrones usados en el prototipo.</p>
      <h2>Colores</h2>
      <div className="swatches">{COLORS.map(([n, h, u]) => <div key={h} className="swatch"><span style={{ background: h }} /><strong>{n}</strong><code>{h}</code><small>{u}</small></div>)}</div>
      <h2>Tipografía</h2>
      <div className="type-scale card">
        <p className="ts-h1">H1 · Space Grotesk Bold 44/52</p><p className="ts-h2">H2 · Space Grotesk Bold 32/40</p>
        <p className="ts-h3">H3 · Space Grotesk Medium 22/30</p><p className="price-big">S/ 4,599.00 · Precio destacado 28/36</p>
        <p>Cuerpo · Inter Regular 16/24</p><p className="muted sm">Texto secundario · Inter Regular 14/20</p>
      </div>
      <h2>Botones y estados</h2>
      <div className="ds-row">
        <button className="btn btn-primary"><ShoppingCart size={16} /> Agregar al carrito</button>
        <button className="btn btn-primary is-hover">Hover</button>
        <button className="btn btn-primary is-pressed">Presionado</button>
        <button className="btn btn-primary is-focus">Foco</button>
        <button className="btn btn-primary" disabled>Deshabilitado</button>
        <button className="btn btn-secondary">Secundario</button>
      </div>
      <h2>Componentes</h2>
      <div className="ds-row"><Badge>Nuevo</Badge><Badge>Más vendido</Badge><Badge>Oferta</Badge><Badge>En stock</Badge>
        <QuantitySelector value={q} onChange={setQ} /><Tooltip text="Tooltip de ayuda"><span className="link-btn">Pasa el cursor aquí</span></Tooltip><Spinner label="Cargando…" /></div>
      <div className="ds-col">
        <Alert kind="success">Producto agregado al carrito</Alert>
        <Alert kind="error">No se pudo agregar el producto. Inténtalo de nuevo.</Alert>
        <Alert kind="info">Esta es una compra simulada. No se solicitarán datos de pago.</Alert>
        <Stepper steps={['Datos', 'Entrega', 'Revisión']} current={1} />
      </div>
      <h2>27 patrones de interfaz implementados</h2>
      <div className="grid-4 patterns">{Object.entries(PATTERNS).map(([g, list]) => (
        <div key={g} className="card"><h3>{g}</h3><ol>{list.map((x) => <li key={x}>{x}</li>)}</ol></div>
      ))}</div>
    </div>
  )
}
