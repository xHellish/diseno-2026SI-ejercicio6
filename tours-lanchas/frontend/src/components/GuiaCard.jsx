function GuiaCard({ guia }) {
  return (
    <div className="group bg-ocean-800 border border-ocean-700/50 rounded-2xl p-6 hover:border-arena-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-arena-500/10 hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-arena-500/20 to-arena-400/10 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300">
          🧑‍✈️
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-espuma-100 mb-1 group-hover:text-arena-400 transition-colors duration-300">
            {guia.nombre}
          </h3>
          <p className="text-turquesa-400 text-sm font-medium flex items-center gap-1">
            📍 {guia.comunidad}
          </p>
        </div>
        <span className={`w-3 h-3 rounded-full shrink-0 mt-1 ${guia.activo ? 'bg-esmeralda-500 animate-pulse' : 'bg-coral-500'}`} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="bg-ocean-700/30 rounded-xl p-3 text-center">
          <div className="text-arena-400 text-xs font-medium mb-1">Experiencia</div>
          <div className="text-espuma-100 text-lg font-bold">{guia.experiencia || '—'}</div>
          <div className="text-ocean-500 text-[10px]">años</div>
        </div>
        <div className="bg-ocean-700/30 rounded-xl p-3 text-center">
          <div className="text-turquesa-400 text-xs font-medium mb-1">Capacidad</div>
          <div className="text-espuma-100 text-lg font-bold">{guia.capacidadLancha}</div>
          <div className="text-ocean-500 text-[10px]">pasajeros</div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-3 text-sm">
          <span className="text-turquesa-400">⛵</span>
          <span className="text-ocean-500">Lancha:</span>
          <span className="text-espuma-200 font-medium">{guia.nombreLancha}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-turquesa-400">📞</span>
          <span className="text-ocean-500">Contacto:</span>
          <span className="text-espuma-200 font-medium">{guia.telefono}</span>
        </div>
      </div>
    </div>
  )
}

export default GuiaCard
