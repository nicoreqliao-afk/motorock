// ============================================================
// CONFIG POR CLIENTE — editar acá para cada negocio
// Los campos públicos se exponen en GET /api/config
// ============================================================
module.exports = {
  nombre:    'MotoRock Talca',
  whatsapp:  '56976967438',                 // sin '+' ni espacios (formato wa.me)
  direccion: 'Avenida 2 Sur 771, Locales 771 y 777',
  ciudad:    'Talca, Región del Maule',
  email:     'contacto@motorocktalca.cl',
  horario: {
    semana:  '09:00 – 18:30',
    sabado:  '09:00 – 13:00',
    domingo: 'Cerrado',
  },
  instagram: 'motorocktalca',
  // tema (se podría usar para reescribir tokens por cliente)
  colorPrimario: '#0066b1',
  colorAcento:   '#1c69d4',
};
