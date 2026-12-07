import { NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'

const ITEMS = [
  { to: '/', label: 'Hjem', icon: 'home', end: true },
  { to: '/planlegg', label: 'Planlegg', icon: 'calendar' },
  { to: '/fremgang', label: 'Fremgang', icon: 'chart' },
  { to: '/profil', label: 'Profil', icon: 'user' },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Hovedmeny">
      <p className="bottom-nav__brand">
        <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="32" height="32" />
        Sprint Snack
      </p>
      <ul className="bottom-nav__list">
        {ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.end} className="bottom-nav__link">
              <Icon name={item.icon} size={22} />
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
