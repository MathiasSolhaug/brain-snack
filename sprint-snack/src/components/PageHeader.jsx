import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function PageHeader({ title, eyebrow, backTo, backLabel = 'Hjem', children }) {
  return (
    <header className="page-header">
      {backTo && (
        <Link className="back-link" to={backTo}>
          <Icon name="back" size={20} />
          {backLabel}
        </Link>
      )}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="page-title">{title}</h1>
      {children}
    </header>
  )
}
