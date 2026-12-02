import { NavLink } from 'react-router-dom'
import { CalendarIcon, FilesIcon, HomeIcon, SettingsIcon } from '../icons'

const items = [
  { to: '/', label: 'Home', icon: HomeIcon, end: true },
  { to: '/calendar', label: 'Calendar', icon: CalendarIcon },
  { to: '/files', label: 'Files', icon: FilesIcon },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
]

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
          aria-label={item.label}
        >
          <item.icon />
        </NavLink>
      ))}
    </nav>
  )
}
