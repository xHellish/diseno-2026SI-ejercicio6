const BASE_URL = '/api/reservas';

export const reservaApi = {
  async listarReservas() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Error al obtener reservas');
    return res.json();
  },

  async obtenerReserva(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error('Reserva no encontrada');
    return res.json();
  },

  async crearReserva(reserva) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reserva)
    });
    if (!res.ok) throw new Error('Error al crear reserva');
    return res.json();
  },

  async confirmarReserva(id) {
    const res = await fetch(`${BASE_URL}/${id}/confirmar`, {
      method: 'PUT'
    });
    if (!res.ok) throw new Error('Error al confirmar reserva');
    return res.json();
  },

  async cancelarReserva(id) {
    const res = await fetch(`${BASE_URL}/${id}/cancelar`, {
      method: 'PUT'
    });
    if (!res.ok) throw new Error('Error al cancelar reserva');
    return res.json();
  },

  async listarReservasPorTour(tourId) {
    const res = await fetch(`${BASE_URL}/tour/${tourId}`);
    if (!res.ok) throw new Error('Error al obtener reservas del tour');
    return res.json();
  }
};
