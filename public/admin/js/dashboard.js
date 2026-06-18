// ============================================================
// ADMIN DASHBOARD — estadísticas + mensajes recientes
// ============================================================
(function () {
  const { api, escapeHtml } = window.Admin;

  function statCard(valor, label, color) {
    return `<div class="bg-white border border-line p-6">
      <div class="display font-extrabold tnum ${color} text-4xl leading-none">${valor}</div>
      <p class="mt-2 eyebrow text-slate">${label}</p>
    </div>`;
  }

  Promise.all([
    fetch('/api/productos').then(r => r.json()).catch(() => ({ productos: [] })),
    api('/api/contacto').then(r => r.json()).catch(() => ({ mensajes: [], noLeidos: 0 })),
  ]).then(([prod, msg]) => {
    const productos = prod.productos || [];
    const total = productos.length;
    const bajoStock = productos.filter(p => p.stock <= 5).length;
    const noLeidos = msg.noLeidos || 0;

    document.getElementById('stats').innerHTML =
      statCard(total, 'Productos activos', 'text-ink') +
      statCard(bajoStock, 'Stock bajo (≤5)', bajoStock ? 'text-blue' : 'text-ink') +
      statCard(noLeidos, 'Mensajes sin leer', noLeidos ? 'text-blue' : 'text-ink');

    const cont = document.getElementById('msgsRecientes');
    const recientes = (msg.mensajes || []).slice(0, 5);
    if (!recientes.length) {
      cont.innerHTML = '<p class="text-mute">Aún no hay mensajes.</p>';
    } else {
      cont.innerHTML = recientes.map(m => `
        <a href="/admin/mensajes.html" class="block border-b border-line pb-3 last:border-0 hover:opacity-70 transition-opacity">
          <div class="flex items-center justify-between gap-3">
            <span class="font-medium text-ink">${escapeHtml(m.nombre || 'Sin nombre')}</span>
            ${m.leido ? '' : '<span class="w-2 h-2 rounded-full bg-blue shrink-0"></span>'}
          </div>
          <p class="text-mute truncate">${escapeHtml(m.mensaje || '')}</p>
        </a>`).join('');
    }
  });
})();
