import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { tourApi } from '../services/tourApi.js'
import { guiaApi } from '../services/guiaApi.js'
import TourCard from '../components/TourCard.jsx'

function HomePage() {
  const [tours, setTours] = useState([]);
  const [guias, setGuias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      tourApi.listarTours().catch(() => []),
      guiaApi.listarGuias().catch(() => [])
    ]).then(([toursData, guiasData]) => {
      setTours(toursData);
      setGuias(guiasData);
      setLoading(false);
    });
  }, []);

  const stats = [
    { icon: '🚤', value: tours.length, label: 'Tours Disponibles', color: 'turquesa' },
    { icon: '🧑‍✈️', value: guias.length, label: 'Guias Locales', color: 'arena' },
    { icon: '🌊', value: '100%', label: 'Local & Autentico', color: 'turquesa' },
    { icon: '⭐', value: '5.0', label: 'Experiencia', color: 'arena' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-900" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-turquesa-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-arena-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-turquesa-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32 lg:py-40">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-turquesa-500/10 border border-turquesa-500/20 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-turquesa-400 rounded-full animate-pulse" />
              <span className="text-turquesa-400 text-xs font-semibold tracking-wider uppercase">
                Costa Rica — Pacifico & Caribe
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-6">
              <span className="text-espuma-100">Descubre el Mar con </span>
              <span className="bg-gradient-to-r from-turquesa-400 via-turquesa-300 to-arena-400 bg-clip-text text-transparent">
                Guias Locales
              </span>
            </h1>

            <p className="text-ocean-500 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Tours en lancha con capitanes de la comunidad. Snorkel, avistamiento de delfines, 
              pesca artesanal y aventuras en manglares bioluminiscentes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/tours"
                className="bg-gradient-to-r from-turquesa-500 to-turquesa-400 text-ocean-900 px-8 py-4 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-turquesa-500/25 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
                id="hero-cta-tours"
              >
                <span>🚤</span> Explorar Tours
              </Link>
              <Link
                to="/guias"
                className="bg-ocean-700/50 border border-ocean-600/50 text-espuma-100 px-8 py-4 rounded-2xl font-bold text-sm hover:bg-ocean-700 hover:border-ocean-500 transition-all duration-300 flex items-center gap-2"
                id="hero-cta-guias"
              >
                <span>🧑‍✈️</span> Conocer Guias
              </Link>
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64 C360,120 720,0 1080,64 C1260,96 1380,80 1440,64 L1440,120 L0,120 Z" fill="#0f172a" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ocean-800 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-ocean-700/30 border border-ocean-700/50 rounded-2xl p-6 text-center hover:border-turquesa-500/20 transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-3xl block mb-3">{stat.icon}</span>
                <div className={`text-2xl sm:text-3xl font-black mb-1 ${
                  stat.color === 'turquesa' ? 'text-turquesa-400' : 'text-arena-400'
                }`}>
                  {loading ? '...' : stat.value}
                </div>
                <div className="text-ocean-500 text-xs font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-espuma-100 mb-2">
                Tours Destacados
              </h2>
              <p className="text-ocean-500 text-sm">Las mejores experiencias acuaticas</p>
            </div>
            <Link
              to="/tours"
              className="text-turquesa-400 text-sm font-semibold hover:text-turquesa-300 transition-colors flex items-center gap-1"
            >
              Ver todos →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-ocean-800 border border-ocean-700/50 rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-48 bg-ocean-700/50" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-ocean-700/50 rounded w-3/4" />
                    <div className="h-4 bg-ocean-700/50 rounded w-full" />
                    <div className="h-4 bg-ocean-700/50 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tours.slice(0, 3).map(tour => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-r from-turquesa-500/10 to-arena-500/10 border border-ocean-700/50 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-turquesa-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-arena-500/10 rounded-full blur-3xl" />
            <div className="relative">
              <span className="text-5xl block mb-4">🌅</span>
              <h2 className="text-2xl sm:text-3xl font-black text-espuma-100 mb-4">
                ¿Listo para tu proxima aventura?
              </h2>
              <p className="text-ocean-500 mb-8 max-w-lg mx-auto">
                Reserva tu tour ahora y vive una experiencia inolvidable en las aguas de Costa Rica
              </p>
              <Link
                to="/reservas"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-arena-500 to-arena-400 text-ocean-900 px-8 py-4 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-arena-500/25 transition-all duration-300 hover:scale-105"
                id="cta-reservar"
              >
                📋 Hacer una Reserva
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
