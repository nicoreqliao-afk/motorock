// ============================================================
// ADMIN PRODUCTOS — listado + eliminar
// ============================================================
(function () {
  const { api, money, escapeHtml } = window.Admin;
  const tabla = document.getElementById('tabla');

  function fila(p) {
    const img = p.imagen_url || '/assets/img/logo.png';
    const stockColor = p.stock === 0 ? 'text-red-600' : (p.stock <= 5 ? 'text-blue' : 'text-slate');
    return `
      <div class="flex items-center gap-4 p-4 hover:bg-cloud transition-colors" data-id="${p.id}">
        <div class="w-14 h-14 bg-mist shrink-0 overflow-hidden">
          <img src="${escapeHtml(img)}" alt="" class="w-full h-full object-cover" />
        </div>
        <div class="flex-1 min-w-0">
          <p class="display head-up font-semibold text-ink text-sm truncate">${escapeHtml(p.nombre)}${p.destacado ? ' <span class="text-blue">★</span>' : ''}</p>
          <p class="text-xs text-mute mt-0.5">${escapeHtml(p.categoria_nombre || 'Sin categoría')}</p>
        </div>
        <div class="hidden sm:block w-24 text-right">
          <p class="display font-bold text-ink tnum text-sm">${money(p.precio)}</p>
        </div>
        <div class="w-20 text-right ${stockColor}">
          <p class="tnum text-sm font-medium">${p.stock} u.</p>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <a href="/admin/producto-form.html?id=${p.id}" class="btn-label text-carbon hover:text-blue px-3 py-2 border border-line hover:border-blue transition-colors">Editar</a>
          <button data-del="${p.id}" data-nombre="${escapeHtml(p.nombre)}" class="btn-label text-carbon hover:text-red-600 px-3 py-2 border border-line hover:border-red-600 transition-colors">Eliminar</button>
        </div>
      </div>`;
  }

  function cargar() {
    fetch('/api/productos').then(r => r.json()).then(d => {
      const productos = d.productos || [];
      if (!productos.length) {
        tabla.innerHTML = '<div class="p-10 text-center"><p class="text-slate font-light mb-4">No hay productos todavía.</p><a href="/admin/producto-form.html" class="arrow-link inline-flex">Crear el primero <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>';
        return;
      }
      tabla.innerHTML = productos.map(fila).join('');
      tabla.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => eliminar(b.dataset.del, b.dataset.nombre)));
    }).catch(() => { tabla.innerHTML = '<p class="p-8 text-center text-red-600">Error al cargar.</p>'; });
  }

  function eliminar(id, nombre) {
    if (!confirm('¿Eliminar "' + nombre + '"? Dejará de mostrarse en la tienda.')) return;
    api('/api/productos/' + id, { method: 'DELETE' })
      .then(r => r.json())
      .then(d => { if (d.ok) cargar(); else alert('No se pudo eliminar.'); })
      .catch(() => alert('Error al eliminar.'));
  }

  cargar();
})();
