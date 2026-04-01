function TourCard({ tour, onReservar }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC' }).format(price);
  };

  return (
    <div className="group bg-ocean-800 border border-ocean-700/50 rounded-2xl overflow-hidden hover:border-turquesa-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-turquesa-500/10 hover:-translate-y-1">
      <div className="h-48 bg-gradient-to-br from-turquesa-500/20 via-ocean-700 to-ocean-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-800 via-transparent to-transparent" />
        <div className="absolute top-4 right-4 bg-arena-500/90 text-ocean-900 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
          {formatPrice(tour.precio)}
        </div>
        <div className="absolute bottom-4 left-4">
          <div className="flex items-center gap-2 text-turquesa-300">
            <span className="text-2xl">🚤</span>
            <span className="text-xs font-medium bg-ocean-800/60 backdrop-blur-sm px-2 py-1 rounded-lg">
              {tour.duracionHoras}h · {tour.capacidad} personas
            </span>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl opacity-10 group-hover:opacity-20 transition-opacity duration-500">
          🌊
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-espuma-100 mb-2 group-hover:text-turquesa-400 transition-colors duration-300">
          {tour.nombre}
        </h3>
        <p className="text-ocean-500 text-sm mb-4 line-clamp-2 leading-relaxed">
          {tour.descripcion || 'Tour acuatico con guia local certificado'}
        </p>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-turquesa-400 text-xs">📍</span>
          <span className="text-ocean-500 text-xs font-medium">{tour.ubicacion}</span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-ocean-700/50">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${tour.activo ? 'bg-esmeralda-500 animate-pulse' : 'bg-coral-500'}`} />
            <span className="text-xs text-ocean-500">
              {tour.activo ? 'Disponible' : 'No disponible'}
            </span>
          </div>
          {onReservar && (
            <button
              onClick={() => onReservar(tour)}
              className="bg-gradient-to-r from-turquesa-500 to-turquesa-400 text-ocean-900 px-4 py-2 rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-turquesa-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
              id={`reserve-tour-${tour.id}`}
            >
              Reservar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default TourCard
