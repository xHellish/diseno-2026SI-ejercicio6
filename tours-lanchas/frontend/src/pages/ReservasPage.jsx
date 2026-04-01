import { useState, useEffect } from 'react'
import { reservaApi } from '../services/reservaApi.js'
import ReservaForm from '../components/ReservaForm.jsx'

function ReservasPage() {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const fetchReservas = () => {
    reservaApi.listarReservas()
      .then(data => {
        setReservas(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchReservas();
  }, []);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setMessage(null);
    try {
      await reservaApi.crearReserva(data);
      setMessage({ type: 'success', text: '¡Reserva creada exitosamente!' });
      fetchReservas();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmar = async (id) => {
    try {
      await reservaApi.confirmarReserva(id);
      setMessage({ type: 'success', text: 'Reserva confirmada' });
      fetchReservas();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleCancelar = async (id) => {
    try {
      await reservaApi.cancelarReserva(id);
      setMessage({ type: 'success', text: 'Reserva cancelada' });
      fetchReservas();
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const getEstadoBadge = (estado) => {
    const styles = {
      PENDIENTE: 'bg-arena-500/20 text-arena-400 border-arena-500/30',
      CONFIRMADA: 'bg-esmeralda-500/20 text-esmeralda-400 border-esmeralda-500/30',
      CANCELADA: 'bg-coral-500/20 text-coral-400 border-coral-500/30',
    };
    return styles[estado] || styles.PENDIENTE;
  };

  const getEstadoIcon = (estado) => {
    const icons = { PENDIENTE: '⏳', CONFIRMADA: '✅', CANCELADA: '❌' };
    return icons[estado] || '⏳';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">📋</span>
          <h1 className="text-3xl sm:text-4xl font-black text-espuma-100">Reservas</h1>
        </div>
        <p className="text-ocean-500 text-sm ml-12">
          Crea y gestiona reservas para tours en lancha
        </p>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 ${
          message.type === 'success'
            ? 'bg-esmeralda-500/10 border-esmeralda-500/30 text-esmeralda-400'
            : 'bg-coral-500/10 border-coral-500/30 text-coral-400'
        }`}>
          <span>{message.type === 'success' ? '✅' : '⚠️'}</span>
          <span className="text-sm font-medium">{message.text}</span>
          <button
            onClick={() => setMessage(null)}
            className="ml-auto text-sm opacity-60 hover:opacity-100 transition-opacity"
          >
            ✕
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <ReservaForm onSubmit={handleSubmit} loading={submitting} />
        </div>

        {/* Reservas List */}
        <div className="lg:col-span-3">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xl">📦</span>
            <h2 className="text-lg font-bold text-espuma-100">Reservas Existentes</h2>
            <span className="text-xs text-ocean-500 bg-ocean-700/50 px-2 py-1 rounded-lg">
              {reservas.length} total
            </span>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-ocean-800 border border-ocean-700/50 rounded-2xl p-5 animate-pulse">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-ocean-700/50" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-ocean-700/50 rounded w-1/3" />
                      <div className="h-3 bg-ocean-700/50 rounded w-1/2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : reservas.length === 0 ? (
            <div className="bg-ocean-800 border border-ocean-700/50 rounded-2xl p-12 text-center">
              <span className="text-4xl block mb-4">📋</span>
              <p className="text-ocean-500">No hay reservas registradas</p>
              <p className="text-ocean-600 text-xs mt-2">Crea tu primera reserva usando el formulario</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reservas.map(reserva => (
                <div
                  key={reserva.id}
                  className="bg-ocean-800 border border-ocean-700/50 rounded-2xl p-5 hover:border-ocean-600/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-turquesa-500/10 flex items-center justify-center text-lg shrink-0">
                        {getEstadoIcon(reserva.estado)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-espuma-100 truncate">
                          {reserva.nombreCliente}
                        </h3>
                        <p className="text-ocean-500 text-xs mt-0.5">{reserva.emailCliente}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-ocean-500">
                          <span className="flex items-center gap-1">
                            🚤 Tour #{reserva.tourId}
                          </span>
                          <span className="flex items-center gap-1">
                            👥 {reserva.cantidadPersonas} personas
                          </span>
                          <span className="flex items-center gap-1">
                            📅 {reserva.fechaTour}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${getEstadoBadge(reserva.estado)}`}>
                        {reserva.estado}
                      </span>
                      {reserva.estado === 'PENDIENTE' && (
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => handleConfirmar(reserva.id)}
                            className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-esmeralda-500/10 text-esmeralda-400 border border-esmeralda-500/30 hover:bg-esmeralda-500/20 transition-colors"
                            id={`confirm-reserva-${reserva.id}`}
                          >
                            Confirmar
                          </button>
                          <button
                            onClick={() => handleCancelar(reserva.id)}
                            className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-coral-500/10 text-coral-400 border border-coral-500/30 hover:bg-coral-500/20 transition-colors"
                            id={`cancel-reserva-${reserva.id}`}
                          >
                            Cancelar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ReservasPage
