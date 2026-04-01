const BASE_URL = '/api/guias';

export const guiaApi = {
  async listarGuias() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Error al obtener guias');
    return res.json();
  },

  async obtenerGuia(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error('Guia no encontrado');
    return res.json();
  },

  async crearGuia(guia) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(guia)
    });
    if (!res.ok) throw new Error('Error al registrar guia');
    return res.json();
  }
};
