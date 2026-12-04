// Ilustraciones vectoriales propias de cada categoría (evita usar fotos con derechos de autor).
// Fondo neutro #F1F5F9 y encuadre homogéneo, según el estilo gráfico del informe.
export default function ProductArt({ product, variant = 0, className = '' }) {
  const c = product.tone
  const k = product.category
  const rot = [0, -8, 8, 0][variant % 4]
  const scale = [1, 0.92, 0.92, 1.12][variant % 4]
  const dark = '#0B1B3B', mid = '#475569', light = '#CBD5E1'
  const shapes = {
    audifonos: (
      <g>
        <path d="M60 92 C60 46 140 46 140 92" fill="none" stroke={c} strokeWidth="10" strokeLinecap="round" />
        <rect x="46" y="84" width="28" height="42" rx="12" fill={c} />
        <rect x="126" y="84" width="28" height="42" rx="12" fill={c} />
        <rect x="52" y="92" width="16" height="26" rx="7" fill={light} opacity=".5" />
        <rect x="132" y="92" width="16" height="26" rx="7" fill={light} opacity=".5" />
      </g>
    ),
    teclados: (
      <g>
        <rect x="28" y="62" width="144" height="56" rx="8" fill={c} />
        {Array.from({ length: 3 }).map((_, r) =>
          Array.from({ length: 11 }).map((_, i) => (
            <rect key={r + '-' + i} x={36 + i * 12} y={70 + r * 13} width="9" height="9" rx="2" fill={c === '#22D3EE' ? dark : '#E2E8F0'} opacity=".9" />
          )))}
        <rect x="60" y="106" width="80" height="7" rx="2" fill={c === '#22D3EE' ? dark : '#E2E8F0'} />
      </g>
    ),
    mouse: (
      <g>
        <rect x="74" y="40" width="52" height="84" rx="26" fill={c} />
        <line x1="100" y1="42" x2="100" y2="72" stroke={c === '#22D3EE' ? dark : light} strokeWidth="2" />
        <rect x="96" y="52" width="8" height="14" rx="4" fill={c === '#22D3EE' ? dark : light} />
      </g>
    ),
    monitores: (
      <g>
        <rect x="32" y="34" width="136" height="80" rx="6" fill={dark} />
        <rect x="38" y="40" width="124" height="68" rx="3" fill={c === dark ? '#1D4ED8' : c} />
        <path d="M38 96 L80 66 L104 84 L130 60 L162 90 L162 108 L38 108 Z" fill="#fff" opacity=".18" />
        <rect x="92" y="114" width="16" height="12" fill={mid} />
        <rect x="74" y="124" width="52" height="6" rx="3" fill={mid} />
      </g>
    ),
    computadoras: product.id === 'pc-gamer-x' ? (
      <g>
        <rect x="70" y="30" width="60" height="98" rx="6" fill={dark} />
        <rect x="78" y="40" width="44" height="60" rx="4" fill={c} opacity=".85" />
        <circle cx="100" cy="70" r="14" fill="none" stroke="#22D3EE" strokeWidth="3" />
        <circle cx="100" cy="114" r="4" fill="#22D3EE" />
      </g>
    ) : (
      <g>
        <rect x="46" y="38" width="108" height="70" rx="6" fill={c} />
        <rect x="52" y="44" width="96" height="58" rx="3" fill="#1D4ED8" opacity={c === '#1D4ED8' ? 0.4 : 1} />
        <path d="M52 92 L84 70 L104 84 L124 66 L148 86 L148 102 L52 102 Z" fill="#fff" opacity=".2" />
        <path d="M30 110 H170 L160 122 H40 Z" fill={mid} />
      </g>
    ),
    moviles: product.id === 'tablet-tab-11' ? (
      <g>
        <rect x="52" y="30" width="96" height="100" rx="10" fill={c} />
        <rect x="58" y="38" width="84" height="84" rx="4" fill="#1D4ED8" />
        <circle cx="100" cy="34" r="1.5" fill={light} />
      </g>
    ) : (
      <g>
        <rect x="76" y="26" width="48" height="104" rx="10" fill={c} />
        <rect x="80" y="34" width="40" height="88" rx="5" fill={c === '#22D3EE' ? dark : '#1D4ED8'} />
        <rect x="92" y="29" width="16" height="3" rx="1.5" fill={light} />
        <path d="M80 104 L94 90 L104 98 L120 84 L120 122 L80 122 Z" fill="#fff" opacity=".2" />
      </g>
    ),
    accesorios: product.id === 'webcam-hd' ? (
      <g>
        <rect x="64" y="50" width="72" height="40" rx="20" fill={c} />
        <circle cx="100" cy="70" r="13" fill={mid} /><circle cx="100" cy="70" r="7" fill="#1D4ED8" />
        <rect x="94" y="90" width="12" height="18" fill={mid} /><rect x="76" y="106" width="48" height="6" rx="3" fill={mid} />
      </g>
    ) : product.id === 'soporte-laptop' ? (
      <g>
        <path d="M50 116 L100 52 L150 52" fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" />
        <path d="M70 116 H150" stroke={mid} strokeWidth="8" strokeLinecap="round" />
        <rect x="96" y="40" width="64" height="8" rx="3" fill={dark} />
      </g>
    ) : (
      <g>
        <rect x="60" y="58" width="80" height="34" rx="8" fill={c} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={68 + i * 17} y="70" width="11" height="8" rx="2" fill={light} />)}
        <path d="M140 75 C160 75 160 110 176 110" fill="none" stroke={dark} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  }
  return (
    <svg className={'art ' + className} viewBox="0 0 200 150" role="img" aria-label={product.name}>
      <rect width="200" height="150" fill="#F1F5F9" />
      <ellipse cx="100" cy="134" rx="64" ry="6" fill="#CBD5E1" opacity=".6" />
      <g transform={`rotate(${rot} 100 80) translate(${100 - 100 * scale} ${80 - 80 * scale}) scale(${scale})`}>{shapes[k]}</g>
    </svg>
  )
}
