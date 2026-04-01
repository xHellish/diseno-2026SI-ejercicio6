import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: '/', label: 'Inicio', icon: '🏠' },
    { to: '/tours', label: 'Tours', icon: '🚤' },
    { to: '/guias', label: 'Guias', icon: '🧑‍✈️' },
    { to: '/reservas', label: 'Reservas', icon: '📋' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-ocean-800/80 backdrop-blur-xl border-b border-ocean-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🚤</span>
            <div>
              <span className="text-lg font-bold bg-gradient-to-r from-turquesa-400 to-arena-400 bg-clip-text text-transparent">
                Tours en Lanchas
              </span>
              <span className="hidden sm:block text-[10px] text-ocean-500 font-medium tracking-wider uppercase">
                Guias Locales Costa Rica
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  isActive(link.to)
                    ? 'bg-turquesa-500/20 text-turquesa-400 shadow-lg shadow-turquesa-500/10'
                    : 'text-ocean-500 hover:text-espuma-100 hover:bg-ocean-700/50'
                }`}
              >
                <span className="text-base">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-ocean-500 hover:text-espuma-100 hover:bg-ocean-700/50 transition-colors"
            id="mobile-menu-toggle"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-1 animate-fade-in">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-3 ${
                  isActive(link.to)
                    ? 'bg-turquesa-500/20 text-turquesa-400'
                    : 'text-ocean-500 hover:text-espuma-100 hover:bg-ocean-700/50'
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
