import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  ['/', 'Home'],
  ['/destinations', 'Explore Tamil Nadu'],
  ['/packages', 'Tour Packages'],
  ['/gallery', 'Gallery'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
  ['/booking', 'Booking'],
]

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <NavLink className="brand" to="/">
        <img
          className="brand-mark"
          src="/images/tamil-nadu-state-emblem.svg"
          alt="Tamil Nadu state emblem"
          width="48"
          height="53"
          decoding="async"
        />
        <div>
          <strong>Tamil Nadu Tourism</strong>
          <small>Land of temples, hills, and coasts</small>
        </div>
      </NavLink>

      <nav className="nav-links" aria-label="Primary">
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            to={to}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="topbar-actions">
        <NavLink className="outline-button" to="/login">
          Login
        </NavLink>
        <NavLink className="primary-button" to="/admin">
          Admin
        </NavLink>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}

export default Navbar
