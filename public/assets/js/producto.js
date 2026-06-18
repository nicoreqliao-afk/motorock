// ============================================================
// PRODUCTO — ficha dinámica leída por ?id=
// ============================================================
(function () {
  const money = (n) => '$' + Number(n).toLocaleString('es-CL');
  const WA = '56976967438';
  const $cont = document.getElementById('producto');
  const id = new URLSearchParams(location.search).get('id');

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function noEncontrado(msg) {
    $cont.innerHTML = `
      <div class="text-center py-20">
        <p class="display head-up text-ink text-2xl font-bold">${escapeHtml(msg || 'Producto no encontrado')}</p>
        <a href="/tienda.html" class="arrow-link mt-6 inline-flex">Volver a la tienda <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>`;
  }

  if (!id) { noEncontrado('Producto no especificado'); return; }

  fetch('/api/productos/' + encodeURIComponent(id))
    .then(r => r.json())
    .then(d => {
      if (!d.ok || !d.producto) { noEncontrado(); return; }
      render(d.producto);
    })
    .catch(() => noEncontrado('No se pudo cargar el producto'));

  function render(p) {
    document.title = p.nombre + ' — MotoRock Talca';
    const oferta = p.precio_original && p.precio_original > p.precio;
    const off = oferta ? Math.round((1 - p.precio / p.precio_original) * 100) : 0;
    const img = p.imagen_url || '/assets/img/logo.png';
    const colores = (p.variantes || []).filter(v => v.tipo === 'color');
    const tallas = (p.variantes || []).filter(v => v.tipo === 'talla');

    let variantesHTML = '';
    if (colores.length) {
      variantesHTML += `
        <div class="mt-8">
          <span class="eyebrow text-slate block mb-3">Color</span>
          <div class="flex items-center gap-3.5" id="pd-colores">
            ${colores.map((v, i) => `<span class="swatch ${i === 0 ? 'is-active' : ''}" style="background:${escapeHtml(v.hex || '#ccc')}" data-val="${escapeHtml(v.valor)}" title="${escapeHtml(v.valor)}" aria-label="${escapeHtml(v.valor)}"></span>`).join('')}
          </div>
          <p class="mt-3 text-sm text-slate">Color: <span id="pd-color-sel" class="text-ink font-medium">${escapeHtml(colores[0].valor)}</span></p>
        </div>`;
    }
    if (tallas.length) {
      variantesHTML += `
        <div class="mt-8">
          <span class="eyebrow text-slate block mb-3">Talla</span>
          <div class="flex flex-wrap items-center gap-2.5" id="pd-tallas">
            ${tallas.map((v, i) => `<button type="button" data-val="${escapeHtml(v.valor)}" class="pd-talla btn-label px-4 py-2.5 border transition-colors ${i === 0 ? 'bg-ink text-white border-ink' : 'bg-white text-carbon border-line hover:border-ink'}">${escapeHtml(v.valor)}</button>`).join('')}
          </div>
        </div>`;
    }

    const stockHTML = p.stock > 0
      ? `<p class="mt-7 text-sm text-slate flex items-center gap-2"><span class="inline-block w-2 h-2 rounded-full bg-green-500"></span> En stock${p.stock <= 5 ? ` · últimas ${p.stock} unidades` : ''}</p>`
      : `<p class="mt-7 text-sm text-slate flex items-center gap-2"><span class="inline-block w-2 h-2 rounded-full bg-mute"></span> Sin stock — consulta disponibilidad</p>`;

    $cont.innerHTML = `
      <nav class="btn-label text-mute flex items-center gap-2 mb-8 flex-wrap">
        <a href="/tienda.html" class="hover:text-blue">Tienda</a>
        <span>/</span>
        <a href="/tienda.html?cat=${escapeHtml(p.categoria_slug || '')}" class="hover:text-blue">${escapeHtml(p.categoria_nombre || '')}</a>
        <span>/</span>
        <span class="text-carbon">${escapeHtml(p.nombre)}</span>
      </nav>

      <div class="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        <div class="relative bg-mist aspect-square overflow-hidden">
          <img src="${escapeHtml(img)}" alt="${escapeHtml(p.nombre)}" class="w-full h-full object-cover" />
          ${oferta ? `<span class="absolute top-5 left-5 bg-blue text-white btn-label px-3 py-1.5">-${off}%</span>` : ''}
        </div>

        <div>
          <span class="eyebrow text-blue block mb-4">${escapeHtml(p.categoria_nombre || '')}</span>
          <h1 class="display head-up font-bold text-ink leading-[1.05] text-[clamp(1.8rem,4vw,2.7rem)]">${escapeHtml(p.nombre)}</h1>

          <div class="mt-6 flex items-end gap-3">
            <span class="display font-extrabold text-ink tnum text-[clamp(2rem,4.5vw,3rem)] leading-none">${money(p.precio)}</span>
            ${oferta ? `<span class="text-mute font-light line-through tnum mb-1.5">${money(p.precio_original)}</span>` : ''}
          </div>

          <p class="mt-6 text-slate font-light leading-relaxed max-w-lg">${escapeHtml(p.descripcion || '')}</p>

          ${variantesHTML}
          ${stockHTML}

          <div class="mt-9 flex flex-col sm:flex-row gap-3.5">
            <a id="pd-wa" href="#" target="_blank" rel="noopener" class="btn btn-primary btn-label">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.515 5.26l-.999 3.648 3.973-1.607zm5.586-5.184c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              Consultar por WhatsApp
            </a>
            <a href="/tienda.html" class="btn btn-outline btn-label">Seguir viendo</a>
          </div>
        </div>
      </div>`;

    // ── Estado de selección ──
    const seleccion = { color: colores[0] ? colores[0].valor : null, talla: tallas[0] ? tallas[0].valor : null };

    function actualizarWa() {
      let extra = '';
      if (seleccion.color) extra += ' color ' + seleccion.color;
      if (seleccion.talla) extra += ' talla ' + seleccion.talla;
      const msg = `Hola MotoRock, quiero el ${p.nombre}${extra}. ¿Tienen stock?`;
      const a = document.getElementById('pd-wa');
      if (a) a.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    }
    actualizarWa();

    const colWrap = document.getElementById('pd-colores');
    if (colWrap) colWrap.querySelectorAll('.swatch').forEach(s => s.addEventListener('click', () => {
      colWrap.querySelectorAll('.swatch').forEach(x => x.classList.remove('is-active'));
      s.classList.add('is-active');
      seleccion.color = s.dataset.val;
      const lbl = document.getElementById('pd-color-sel'); if (lbl) lbl.textContent = s.dataset.val;
      actualizarWa();
    }));

    const talWrap = document.getElementById('pd-tallas');
    if (talWrap) talWrap.querySelectorAll('.pd-talla').forEach(b => b.addEventListener('click', () => {
      talWrap.querySelectorAll('.pd-talla').forEach(x => { x.classList.remove('bg-ink', 'text-white', 'border-ink'); x.classList.add('bg-white', 'text-carbon', 'border-line'); });
      b.classList.add('bg-ink', 'text-white', 'border-ink'); b.classList.remove('bg-white', 'text-carbon', 'border-line');
      seleccion.talla = b.dataset.val;
      actualizarWa();
    }));
  }
})();
