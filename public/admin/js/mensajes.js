// ============================================================
// ADMIN MENSAJES — listar + marcar como leído
// ============================================================
(function () {
  const { api, escapeHtml } = window.Admin;
  const lista = document.getElementById('lista');

  function fecha(s) {
    if (!s) return '';
    const d = new Date(s.replace(' ', 'T') + 'Z');
    if (isNaN(d)) return s;
    return d.toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' }) +
           ' · ' + d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
  }

  function tarjeta(m) {
    return `
      <article class="bg-white border ${m.leido ? 'border-line' : 'border-blue'} p-5" data-id="${m.id}">
        <div class="flex items-start justify-between gap-4 mb-2">
          <div>
            <p class="display head-up font-semibold text-ink text-base">${escapeHtml(m.nombre || 'Sin nombre')}${m.leido ? '' : ' <span class="inline-block w-2 h-2 rounded-full bg-blue align-middle ml-1"></span>'}</p>
            <p class="text-sm text-slate mt-0.5">
              <a href="mailto:${escapeHtml(m.email)}" class="hover:text-blue">${escapeHtml(m.email || '')}</a>
              ${m.telefono ? ' · ' + escapeHtml(m.telefono) : ''}
            </p>
          </div>
          <span class="text-xs text-mute shrink-0 tnum">${fecha(m.creado_en)}</span>
        </div>
        <p class="text-carbon font-light leading-relaxed whitespace-pre-line">${escapeHtml(m.mensaje || '')}</p>
        <div class="mt-4 flex items-center gap-3">
          ${m.telefono ? `<a href="https://wa.me/${escapeHtml(String(m.telefono).replace(/[^0-9]/g, ''))}" target="_blank" rel="noopener" class="btn-label text-blue hover:text-blue-bright">Responder WhatsApp</a>` : ''}
          ${m.leido ? '<span class="btn-label text-mute">Leído</span>' : `<button data-leido="${m.id}" class="btn-label text-carbon hover:text-blue">Marcar como leído</button>`}
        </div>
      </article>`;
  }

  function cargar() {
    api('/api/contacto').then(r => r.json()).then(d => {
      const msgs = d.mensajes || [];
      if (!msgs.length) { lista.innerHTML = '<div class="bg-white border border-line p-10 text-center text-slate font-light">Aún no hay mensajes.</div>'; return; }
      lista.innerHTML = msgs.map(tarjeta).join('');
      lista.querySelectorAll('[data-leido]').forEach(b => b.addEventListener('click', () => marcarLeido(b.dataset.leido)));
    }).catch(() => { lista.innerHTML = '<p class="text-red-600">Error al cargar los mensajes.</p>'; });
  }

  function marcarLeido(id) {
    api('/api/contacto/' + id + '/leido', { method: 'PATCH' })
      .then(r => r.json())
      .then(d => { if (d.ok) cargar(); })
      .catch(() => {});
  }

  cargar();
})();
