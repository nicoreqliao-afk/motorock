// ============================================================
// TIENDA — catálogo con filtros por categoría + búsqueda
// ============================================================
(function () {
  const money = (n) => '$' + Number(n).toLocaleString('es-CL');
  const params = new URLSearchParams(location.search);
  let catActiva = params.get('cat') || '';
  const busqueda = (params.get('buscar') || '').trim().toLowerCase();

  let TODOS = [];

  const $grid = document.getElementById('grid');
  const $vacio = document.getElementById('vacio');
  const $cargando = document.getElementById('cargando');
  const $filtros = document.getElementById('filtros');

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function cardHTML(p) {
    const oferta = p.precio_original && p.precio_original > p.precio;
    const off = oferta ? Math.round((1 - p.precio / p.precio_original) * 100) : 0;
    const img = p.imagen_url || '/assets/img/logo.png';
    return `
      <a href="/producto.html?id=${p.id}" class="tile group block">
        <div class="tile-img relative aspect-square bg-mist overflow-hidden">
          <img src="${escapeHtml(img)}" alt="${escapeHtml(p.nombre)}" loading="lazy" decoding="async" class="w-full h-full object-cover" />
          ${oferta ? `<span class="absolute top-3 left-3 bg-blue text-white btn-label px-2.5 py-1 text-[0.7rem]">-${off}%</span>` : ''}
          ${p.stock === 0 ? `<span class="absolute top-3 right-3 bg-ink/80 text-white btn-label px-2.5 py-1 text-[0.7rem]">Agotado</span>` : ''}
        </div>
        <div class="pt-5">
          <span class="eyebrow text-mute">${escapeHtml(p.categoria_nombre || '')}</span>
          <h3 class="mt-2 display head-up font-semibold text-ink text-base sm:text-lg leading-snug group-hover:text-blue transition-colors">${escapeHtml(p.nombre)}</h3>
          <div class="mt-3 flex items-baseline gap-2 flex-wrap">
            <span class="display font-bold text-ink tnum text-lg sm:text-xl">${money(p.precio)}</span>
            ${oferta ? `<span class="text-mute line-through tnum text-sm">${money(p.precio_original)}</span>` : ''}
          </div>
        </div>
      </a>`;
  }

  function render() {
    let lista = TODOS.slice();
    if (catActiva) lista = lista.filter(p => p.categoria_slug === catActiva);
    if (busqueda) lista = lista.filter(p => (p.nombre + ' ' + (p.descripcion || '')).toLowerCase().includes(busqueda));

    $cargando.style.display = 'none';
    if (!lista.length) { $grid.innerHTML = ''; $vacio.classList.remove('hidden'); return; }
    $vacio.classList.add('hidden');
    $grid.innerHTML = lista.map(cardHTML).join('');
  }

  function renderFiltros(categorias) {
    const botones = [{ slug: '', nombre: 'Todo' }].concat(categorias.filter(c => c.total > 0));
    $filtros.innerHTML = botones.map(c => {
      const activo = c.slug === catActiva;
      return `<button type="button" data-cat="${c.slug}" class="btn-label px-4 py-2.5 border transition-colors ${activo ? 'bg-ink text-white border-ink' : 'bg-white text-carbon border-line hover:border-ink'}">${c.nombre}</button>`;
    }).join('');
    $filtros.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        catActiva = b.dataset.cat;
        const url = new URL(location.href);
        if (catActiva) url.searchParams.set('cat', catActiva); else url.searchParams.delete('cat');
        history.replaceState(null, '', url);
        renderFiltros(categorias);
        render();
      });
    });
  }

  Promise.all([
    fetch('/api/productos').then(r => r.json()),
    fetch('/api/categorias').then(r => r.json()),
  ]).then(([prod, cat]) => {
    TODOS = (prod.ok && prod.productos) || [];
    renderFiltros((cat.ok && cat.categorias) || []);
    render();
  }).catch(() => {
    $cargando.textContent = 'No se pudo cargar el catálogo. Reintenta más tarde.';
  });
})();
