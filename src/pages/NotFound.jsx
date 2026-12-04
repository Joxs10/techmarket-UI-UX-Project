import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { EmptyState } from '../components/ui'
export default function NotFound() {
  return <div className="container page"><EmptyState icon={SearchX} title="Página no encontrada" text="La dirección no existe o cambió." action={<Link className="btn btn-primary" to="/">Volver al inicio</Link>} /></div>
}
