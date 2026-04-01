import { useState, useEffect } from 'react'
import { tourApi } from '../services/tourApi.js'
import TourList from '../components/TourList.jsx'

function ToursPage() {
  const [tours, setTours] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchUbicacion, setSearchUbicacion] = useState('');
  const [precioMin, setPrecioMin] = useState('');
  const [precioMax, setPrecioMax] = useState('');

  useEffect(() => {
    tourApi.listarTours()
      .then(data => {
        setTours(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...tours];

    if (searchUbicacion) {
      result = result.filter(t =>
        t.ubicacion.toLowerCase().includes(searchUbicacion.toLowerCase())
      );
    }

    if (precioMin) {
      result = result.filter(t => t.precio >= Number(precioMin));
    }

    if (precioMax) {
      result = result.filter(t => t.precio <= Number(precioMax));
    }

    setFiltered(result);
  }, [searchUbicacion, precioMin, precioMax, tours]);

  const clearFilters = () => {
    setSearchUbicacion('');
    setPrecioMin('');
    setPrecioMax('');
  };

  const ubicaciones = [...new Set(tours.map(t => t.ubicacion))];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">🚤</span>
          <h1 className="text-3xl sm:text-4xl font-black text-espuma-100">Tours Disponibles</h1>
        </div>
        <p className="text-ocean-500 text-sm ml-12">
          Explora nuestros tours y encuentra tu proxima aventura acuatica
        </p>
      </div>

      {/* Filters */}
      <div className="bg-ocean-800 border border-ocean-700/50 rounded-2xl p-5 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm">🔍</span>
          <span className="text-sm font-semibold text-espuma-200">Filtros</span>
          {(searchUbicacion || precioMin || precioMax) && (
            <button
              onClick={clearFilters}
              className="ml-auto text-xs text-coral-400 hover:text-coral-300 font-medium transition-colors"
              id="clear-filters"
            >
              Limpiar filtros
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-ocean-500 mb-1">Ubicacion</label>
            <select
              value={searchUbicacion}
              onChange={e => setSearchUbicacion(e.target.value)}
              className="w-full bg-ocean-700/50 border border-ocean-600/50 rounded-xl px-3 py-2.5 text-espuma-100 text-sm focus:outline-none focus:border-turquesa-500/50 transition-colors"
              id="filter-ubicacion"
            >
              <option value="">Todas las ubicaciones</option>
              {ubicaciones.map(u => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-ocean-500 mb-1">Precio minimo (₡)</label>
            <input
              type="number"
              value={precioMin}
              onChange={e => setPrecioMin(e.target.value)}
              placeholder="0"
              className="w-full bg-ocean-700/50 border border-ocean-600/50 rounded-xl px-3 py-2.5 text-espuma-100 text-sm placeholder-ocean-500 focus:outline-none focus:border-turquesa-500/50 transition-colors"
              id="filter-precio-min"
            />
          </div>
          <div>
            <label className="block text-xs text-ocean-500 mb-1">Precio maximo (₡)</label>
            <input
              type="number"
              value={precioMax}
              onChange={e => setPrecioMax(e.target.value)}
              placeholder="100000"
              className="w-full bg-ocean-700/50 border border-ocean-600/50 rounded-xl px-3 py-2.5 text-espuma-100 text-sm placeholder-ocean-500 focus:outline-none focus:border-turquesa-500/50 transition-colors"
              id="filter-precio-max"
            />
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-ocean-500 text-sm">
          Mostrando <span className="text-turquesa-400 font-semibold">{filtered.length}</span> tours
        </p>
      </div>

      {/* Tour List */}
      <TourList tours={filtered} loading={loading} />
    </div>
  )
}

export default ToursPage
