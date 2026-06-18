// ============================================================
// HOME — alimenta el "producto destacado" desde la API
// (el HTML ya trae el LS2 por defecto como fallback)
// ============================================================
(function () {
  const money = (n) => '$' + Number(n).toLocaleString('es-CL');
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  fetch('/api/productos')
    .then(r => r.json())
    .then(d => {
      if (!d.ok || !d.productos || !d.productos.length) return;
      const p = d.productos.find(x => x.destacado) || d.productos[0];

      set('sc-nombre', p.nombre);
      if (p.descripcion) set('sc-desc', p.descripcion);
      set('sc-precio', money(p.precio));

      const orig = document.getElementById('sc-precio-orig');
      if (orig) {
        if (p.precio_original && p.precio_original > p.precio) {
          orig.textContent = money(p.precio_original);
          orig.style.display = '';
        } else { orig.style.display = 'none'; }
      }

      const badge = document.getElementById('sc-badge');
      if (badge) {
        if (p.precio_original && p.precio_original > p.precio) {
          const off = Math.round((1 - p.precio / p.precio_original) * 100);
          badge.textContent = '-' + off + '%';
          badge.style.display = '';
        } else { badge.style.display = 'none'; }
      }

      const link = document.getElementById('sc-link');
      if (link) link.href = '/producto.html?id=' + p.id;

      const img = document.getElementById('sc-img');
      if (img && p.imagen_url) { img.src = p.imagen_url; img.alt = p.nombre; }
    })
    .catch(() => { /* se queda con el fallback del HTML */ });
})();
