// ============================================================
// ADMIN PRODUCTO-FORM — crear / editar producto (+ imagen + variantes)
// ============================================================
(function () {
  const { api, escapeHtml } = window.Admin;
  const id = new URLSearchParams(location.search).get('id');
  const esEdicion = !!id;

  const $ = (x) => document.getElementById(x);
  const variantesBox = $('variantes');
  const variantesVacio = $('variantesVacio');

  if (esEdicion) { $('formTitulo').textContent = 'Editar producto'; }

  // ── Cargar categorías ──
  fetch('/api/categorias').then(r => r.json()).then(d => {
    const sel = $('categoria');
    (d.categorias || []).forEach(c => {
      const o = document.createElement('option');
      o.value = c.id; o.textContent = c.nombre;
      sel.appendChild(o);
    });
    if (esEdicion) cargarProducto();
  });

  // ── Variantes ──
  function actualizarVacio() {
    variantesVacio.style.display = variantesBox.children.length ? 'none' : '';
  }
  function addVariante(tipo, data) {
    data = data || {};
    const row = document.createElement('div');
    row.className = 'variante flex items-center gap-2 bg-cloud border border-line p-2.5';
    row.dataset.tipo = tipo;
    const esColor = tipo === 'color';
    row.innerHTML = `
      <span class="eyebrow text-mute w-12 shrink-0">${esColor ? 'Color' : 'Talla'}</span>
      <input class="v-valor inp" style="height:2.5rem" placeholder="${esColor ? 'Negro mate' : 'M'}" value="${escapeHtml(data.valor || '')}" />
      ${esColor ? `<input class="v-hex" type="color" value="${escapeHtml(data.hex || '#0066b1')}" style="width:2.5rem;height:2.5rem;border:1px solid #e6e7e9;background:none;cursor:pointer" />` : ''}
      <input class="v-stock inp tnum" style="height:2.5rem;width:5rem" type="number" min="0" placeholder="stock" value="${data.stock != null ? data.stock : 0}" />
      <button type="button" class="v-del btn-label text-mute hover:text-red-600 px-2 shrink-0" aria-label="Quitar">✕</button>`;
    row.querySelector('.v-del').addEventListener('click', () => { row.remove(); actualizarVacio(); });
    variantesBox.appendChild(row);
    actualizarVacio();
  }
  $('addColor').addEventListener('click', () => addVariante('color'));
  $('addTalla').addEventListener('click', () => addVariante('talla'));

  function collectVariantes() {
    return Array.from(variantesBox.querySelectorAll('.variante')).map(row => {
      const tipo = row.dataset.tipo;
      const valor = row.querySelector('.v-valor').value.trim();
      const hexEl = row.querySelector('.v-hex');
      const stock = parseInt(row.querySelector('.v-stock').value, 10) || 0;
      return { tipo, valor, hex: hexEl ? hexEl.value : null, stock };
    }).filter(v => v.valor);
  }

  // ── Subir imagen ──
  $('imgFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    $('imgMsg').textContent = 'Subiendo…';
    const fd = new FormData();
    fd.append('imagen', file);
    api('/api/uploads', { method: 'POST', body: fd })
      .then(r => r.json())
      .then(d => {
        if (d.ok && d.url) {
          $('imagen_url').value = d.url;
          $('imgPreview').src = d.url;
          $('imgMsg').textContent = 'Imagen lista ✓';
        } else { $('imgMsg').textContent = d.error || 'Error al subir'; }
      })
      .catch(() => { $('imgMsg').textContent = 'Error al subir la imagen'; });
  });

  // ── Cargar producto existente ──
  function cargarProducto() {
    fetch('/api/productos/' + id).then(r => r.json()).then(d => {
      if (!d.ok || !d.producto) { $('formMsg').textContent = 'Producto no encontrado'; return; }
      const p = d.producto;
      $('nombre').value = p.nombre || '';
      $('descripcion').value = p.descripcion || '';
      $('precio').value = p.precio;
      $('precio_original').value = p.precio_original || '';
      $('categoria').value = p.categoria_id || '';
      $('stock').value = p.stock || 0;
      $('destacado').checked = !!p.destacado;
      if (p.imagen_url) { $('imagen_url').value = p.imagen_url; $('imgPreview').src = p.imagen_url; }
      (p.variantes || []).forEach(v => addVariante(v.tipo === 'talla' ? 'talla' : 'color', v));
    });
  }

  // ── Guardar ──
  $('prodForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = $('formMsg');
    const btn = $('guardarBtn');

    const payload = {
      nombre: $('nombre').value.trim(),
      descripcion: $('descripcion').value.trim(),
      precio: parseInt($('precio').value, 10) || 0,
      precio_original: $('precio_original').value ? parseInt($('precio_original').value, 10) : null,
      categoria_id: $('categoria').value ? parseInt($('categoria').value, 10) : null,
      stock: parseInt($('stock').value, 10) || 0,
      destacado: $('destacado').checked,
      imagen_url: $('imagen_url').value || null,
      variantes: collectVariantes(),
    };

    if (!payload.nombre || payload.precio < 0) { msg.className = 'text-sm text-red-600 font-light'; msg.textContent = 'Completa nombre y precio.'; return; }

    btn.disabled = true; btn.style.opacity = '0.6';
    msg.className = 'text-sm text-blue font-light'; msg.textContent = 'Guardando…';

    api(esEdicion ? '/api/productos/' + id : '/api/productos', {
      method: esEdicion ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(r => r.json().then(j => ({ status: r.status, j })))
      .then(({ status, j }) => {
        if (j.ok) { location.href = '/admin/productos.html'; }
        else { msg.className = 'text-sm text-red-600 font-light'; msg.textContent = 'Revisa los datos e intenta de nuevo.'; }
      })
      .catch(() => { msg.className = 'text-sm text-red-600 font-light'; msg.textContent = 'Error al guardar.'; })
      .finally(() => { btn.disabled = false; btn.style.opacity = '1'; });
  });
})();
