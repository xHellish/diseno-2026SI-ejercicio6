import { useState, useEffect } from 'react'
import { tourApi } from '../services/tourApi.js'

function ReservaForm({ onSubmit, loading }) {
  const [tours, setTours] = useState([]);
  const [form, setForm] = useState({
    tourId: '',
    nombreCliente: '',
    emailCliente: '',
    cantidadPersonas: 1,
    fechaTour: ''
  });

  useEffect(() => {
    tourApi.listarTours()
      .then(setTours)
      .catch(() => setTours([]));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      tourId: Number(form.tourId),
      cantidadPersonas: Number(form.cantidadPersonas)
    });
    setForm({
      tourId: '',
      nombreCliente: '',
      emailCliente: '',
      cantidadPersonas: 1,
      fechaTour: ''
    });
  };

  const inputClass = "w-full bg-ocean-700/50 border border-ocean-600/50 rounded-xl px-4 py-3 text-espuma-100 text-sm placeholder-ocean-500 focus:outline-none focus:border-turquesa-500/50 focus:ring-2 focus:ring-turquesa-500/20 transition-all duration-300";
  const labelClass = "block text-sm font-medium text-ocean-500 mb-2";

  return (
    <form onSubmit={handleSubmit} className="bg-ocean-800 border border-ocean-700/50 rounded-2xl p-6 space-y-5" id="reserva-form">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">📋</span>
        <h3 className="text-lg font-bold text-espuma-100">Nueva Reserva</h3>
      </div>

      <div>
        <label className={labelClass} htmlFor="tourId">Tour</label>
        <select
          id="tourId"
          name="tourId"
          value={form.tourId}
          onChange={handleChange}
          required
          className={inputClass}
        >
          <option value="">Seleccionar un tour...</option>
          {tours.map(tour => (
            <option key={tour.id} value={tour.id}>
              {tour.nombre} — {tour.ubicacion}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="nombreCliente">Nombre completo</label>
          <input
            type="text"
            id="nombreCliente"
            name="nombreCliente"
            value={form.nombreCliente}
            onChange={handleChange}
            required
            placeholder="Ej: Maria Garcia"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="emailCliente">Email</label>
          <input
            type="email"
            id="emailCliente"
            name="emailCliente"
            value={form.emailCliente}
            onChange={handleChange}
            required
            placeholder="maria@email.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="cantidadPersonas">Personas</label>
          <input
            type="number"
            id="cantidadPersonas"
            name="cantidadPersonas"
            value={form.cantidadPersonas}
            onChange={handleChange}
            required
            min="1"
            max="20"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="fechaTour">Fecha del tour</label>
          <input
            type="date"
            id="fechaTour"
            name="fechaTour"
            value={form.fechaTour}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-turquesa-500 to-turquesa-400 text-ocean-900 py-3 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-turquesa-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        id="submit-reserva"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Procesando...
          </span>
        ) : 'Crear Reserva'}
      </button>
    </form>
  )
}

export default ReservaForm
