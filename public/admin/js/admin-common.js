// ============================================================
// ADMIN COMÚN — guard de sesión + sidebar + helper de API
// Cargar ANTES del JS específico de cada página admin.
// ============================================================
(function () {
  const TOKEN = localStorage.getItem('mr_token');
  if (!TOKEN) { location.href = '/admin/'; return; }

  // ── Helper de fetch autenticado ──
  async function api(url, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ Authorization: 'Bearer ' + TOKEN }, opts.headers || {});
    const r = await fetch(url, opts);
    if (r.status === 401) { localStorage.removeItem('mr_token'); location.href = '/admin/'; throw new Error('no-auth'); }
    return r;
  }
  function logout() { localStorage.removeItem('mr_token'); location.href = '/admin/'; }
  const money = (n) => '$' + Number(n).toLocaleString('es-CL');

  // ── Sidebar / topbar ──
  const ICON = {
    panel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>',
    box: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>',
  };
  const NAV = [
    { href: '/admin/dashboard.html', label: 'Resumen', icon: ICON.panel },
    { href: '/admin/productos.html', label: 'Productos', icon: ICON.box },
    { href: '/admin/mensajes.html', label: 'Mensajes', icon: ICON.mail },
  ];
  const path = location.pathname;
  const navItems = (cls) => NAV.map(n => {
    const active = path === n.href;
    return `<a href="${n.href}" class="${cls} ${active ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}">${n.icon}<span>${n.label}</span></a>`;
  }).join('');

  const shell = document.getElementById('admin-shell');
  if (shell) {
    shell.innerHTML = `
      <aside class="fixed top-0 left-0 bottom-0 w-60 bg-footer flex-col z-40 hidden lg:flex">
        <div class="h-[74px] flex items-center gap-2.5 px-6 border-b border-white/10">
          <img src="/assets/img/logo.png" alt="MotoRock" class="h-8 w-auto bg-white rounded p-0.5" />
          <span class="display font-extrabold text-white tracking-tight">MOTOROCK</span>
        </div>
        <nav class="flex-1 p-4 space-y-1">${navItems('btn-label flex items-center gap-3 px-3 py-3 transition-colors')}</nav>
        <div class="p-4 border-t border-white/10 space-y-1">
          <a href="/" target="_blank" rel="noopener" class="btn-label flex items-center gap-3 px-3 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors">Ver sitio ↗</a>
          <button id="logoutBtn" class="btn-label flex items-center gap-3 px-3 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors w-full text-left">Cerrar sesión</button>
        </div>
      </aside>
      <div class="lg:hidden fixed top-0 inset-x-0 h-14 bg-footer flex items-center justify-between px-4 z-40">
        <div class="flex items-center gap-2"><img src="/assets/img/logo.png" alt="MotoRock" class="h-7 w-auto bg-white rounded p-0.5" /><span class="display font-bold text-white text-sm">ADMIN</span></div>
        <button id="logoutBtnM" class="btn-label text-white/70 hover:text-white">Salir</button>
      </div>
      <nav class="lg:hidden fixed top-14 inset-x-0 bg-footer-2 flex z-30 border-b border-white/10">${navItems('btn-label flex-1 flex items-center justify-center gap-2 px-2 py-3 text-xs transition-colors')}</nav>`;

    const lo = document.getElementById('logoutBtn'); if (lo) lo.addEventListener('click', logout);
    const lom = document.getElementById('logoutBtnM'); if (lom) lom.addEventListener('click', logout);
  }

  window.Admin = { api, logout, money, escapeHtml };
  function escapeHtml(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
})();
