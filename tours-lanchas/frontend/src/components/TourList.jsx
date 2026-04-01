import TourCard from './TourCard.jsx'

function TourList({ tours, loading, onReservar }) {
  if (loading) {
    return (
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
    );
  }

  if (tours.length === 0) {
    return (
      <div className="text-center py-16">
        <span className="text-5xl block mb-4">🌊</span>
        <p className="text-ocean-500 text-lg">No se encontraron tours disponibles</p>
        <p className="text-ocean-600 text-sm mt-2">Intenta con otros filtros</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tours.map(tour => (
        <TourCard key={tour.id} tour={tour} onReservar={onReservar} />
      ))}
    </div>
  )
}

export default TourList
