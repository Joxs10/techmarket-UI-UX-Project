import { Link } from 'react-router-dom'
export default function Logo({ negative, compact }) {
  return (
    <Link to="/" className={'logo' + (negative ? ' neg' : '')} aria-label="TechMarket, ir al inicio">
      <span className="iso" aria-hidden="true">T</span>
      {!compact && <span className="word">TECHMARKET</span>}
    </Link>
  )
}
