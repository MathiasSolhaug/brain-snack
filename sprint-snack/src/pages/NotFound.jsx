import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page">
      <h1 className="page-title">Fant ikke siden</h1>
      <p className="muted">Lenken kan være gammel, eller siden er flyttet.</p>
      <Link className="btn btn--primary" to="/">
        Til forsiden
      </Link>
    </div>
  )
}
