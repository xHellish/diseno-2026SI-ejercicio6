const BASE_URL = '/api/tours';

export const tourApi = {
  async listarTours() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Error al obtener tours');
    return res.json();
  },

  async obtenerTour(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error('Tour no encontrado');
    return res.json();
  },

  async crearTour(tour) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tour)
    });
    if (!res.ok) throw new Error('Error al crear tour');
    return res.json();
  }
};
