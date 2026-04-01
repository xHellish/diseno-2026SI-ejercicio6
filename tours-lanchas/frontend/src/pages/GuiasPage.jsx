import { useState, useEffect } from 'react'
import { guiaApi } from '../services/guiaApi.js'
import GuiaCard from '../components/GuiaCard.jsx'

function GuiasPage() {
  const [guias, setGuias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    guiaApi.listarGuias()
      .then(data => {
        setGuias(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">🧑‍✈️</span>
          <h1 className="text-3xl sm:text-4xl font-black text-espuma-100">Nuestros Guias</h1>
        </div>
        <p className="text-ocean-500 text-sm ml-12">
          Capitanes experimentados de comunidades locales de Costa Rica
        </p>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-arena-500/10 to-turquesa-500/10 border border-ocean-700/50 rounded-2xl p-5 mb-8 flex items-start gap-4">
        <span className="text-2xl mt-0.5">💡</span>
        <div>
          <p className="text-espuma-200 text-sm font-medium mb-1">Guias certificados de la comunidad</p>
          <p className="text-ocean-500 text-xs leading-relaxed">
            Todos nuestros guias son capitanes locales con anos de experiencia navegando las costas de Costa Rica.
            Conocen cada rincón del océano y garantizan una experiencia segura y autentica.
          </p>
        </div>
      </div>

      {/* Stats bar */}
      <div className="flex flex-wrap gap-4 mb-8">
        <div className="bg-ocean-800 border border-ocean-700/50 rounded-xl px-4 py-2 flex items-center gap-2">
          <span className="text-turquesa-400 text-sm">👥</span>
          <span className="text-espuma-200 text-sm font-medium">{guias.length} guias activos</span>
        </div>
        <div className="bg-ocean-800 border border-ocean-700/50 rounded-xl px-4 py-2 flex items-center gap-2">
          <span className="text-arena-400 text-sm">⭐</span>
          <span className="text-espuma-200 text-sm font-medium">
            {guias.length > 0 ? Math.round(guias.reduce((acc, g) => acc + (g.experiencia || 0), 0) / guias.length) : 0} años promedio
          </span>
        </div>
      </div>

      {/* Guias Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-ocean-800 border border-ocean-700/50 rounded-2xl p-6 animate-pulse">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-ocean-700/50" />
                <div className="flex-1 space-y-3">
                  <div className="h-5 bg-ocean-700/50 rounded w-1/2" />
                  <div className="h-4 bg-ocean-700/50 rounded w-1/3" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-5">
                <div className="h-20 bg-ocean-700/50 rounded-xl" />
                <div className="h-20 bg-ocean-700/50 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : guias.length === 0 ? (
        <div className="text-center py-16">
          <span className="text-5xl block mb-4">🧑‍✈️</span>
          <p className="text-ocean-500 text-lg">No hay guias registrados</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guias.map(guia => (
            <GuiaCard key={guia.id} guia={guia} />
          ))}
        </div>
      )}
    </div>
  )
}

export default GuiasPage
