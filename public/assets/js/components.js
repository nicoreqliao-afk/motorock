// ============================================================
// COMPONENTES COMPARTIDOS — navbar + footer + FAB
// Se inyectan en cada página. Coloca este <script> al final del <body>.
// ============================================================
(function () {
  // Valores por defecto (se refrescan desde /api/config)
  const CFG = {
    whatsapp: '56976967438',
    direccion: 'Avenida 2 Sur 771, Locales 771 y 777',
    ciudad: 'Talca, Región del Maule',
    instagram: 'motorocktalca',
    horario: { semana: '09:00 – 18:30', sabado: '09:00 – 13:00', domingo: 'Cerrado' },
  };

  const wa = (txt) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(txt)}`;
  const WA_ICON = '<svg width="18" height="18" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>';

  const LINKS = [
    { href: '/', label: 'Inicio' },
    { href: '/tienda.html', label: 'Tienda' },
    { href: '/taller.html', label: 'Taller' },
    { href: '/contacto.html', label: 'Contacto' },
  ];

  const here = location.pathname.replace(/index\.html$/, '') || '/';
  const isActive = (href) => (href === '/' ? here === '/' : here.startsWith(href.replace('.html', '')));

  // ── NAVBAR ──
  function navHTML() {
    const center = LINKS.map(l =>
      `<a href="${l.href}" class="navlink btn-label ${isActive(l.href) ? 'active text-ink' : 'text-carbon'} hover:text-ink">${l.label}</a>`
    ).join('');
    const mob = LINKS.map(l =>
      `<a href="${l.href}" class="mob-link display head-up font-semibold text-2xl ${isActive(l.href) ? 'text-blue' : 'text-ink'} py-4 border-b border-line">${l.label}</a>`
    ).join('');

    return `
    <header id="hdr" class="fixed top-0 inset-x-0 z-50 bg-white border-b border-line transition-shadow">
      <div class="max-w-shell mx-auto px-5 sm:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-6">
        <a href="/" class="flex items-center gap-3 shrink-0" aria-label="MotoRock, inicio">
          <img src="/assets/img/logo.png" alt="MotoRock" class="h-10 sm:h-12 w-auto" />
          <span class="block w-px h-6 bg-line shrink-0" aria-hidden="true"></span>
          <span class="display font-extrabold text-lg sm:text-xl tracking-tight leading-none select-none"><span class="text-ink">MOTO</span><span class="text-blue">ROCK</span></span>
        </a>
        <nav class="hidden lg:flex items-center gap-9 absolute left-1/2 -translate-x-1/2">${center}</nav>
        <div class="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button id="searchBtn" class="w-10 h-10 flex items-center justify-center text-carbon hover:text-blue" aria-label="Buscar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <a href="${wa('Hola MotoRock, quiero consultar.')}" target="_blank" rel="noopener" class="btn btn-primary btn-label hidden sm:inline-flex h-10 px-5">${WA_ICON}<span>WhatsApp</span></a>
          <button id="menuBtn" class="lg:hidden w-10 h-10 flex items-center justify-center text-ink" aria-label="Menú" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
      <div id="searchRow" class="search-row border-t border-line bg-cloud">
        <form action="/tienda.html" method="get" class="max-w-shell mx-auto px-5 sm:px-8 py-4 flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" name="buscar" placeholder="Busca cascos, aceites, repuestos…" class="flex-1 bg-transparent text-ink placeholder:text-mute outline-none text-base" />
        </form>
      </div>
    </header>
    <div id="mobileMenu" class="mobile-menu fixed inset-0 z-[55] bg-white lg:hidden flex flex-col">
      <div class="h-16 px-5 flex items-center justify-between border-b border-line">
        <a href="/" class="flex items-center gap-2.5" aria-label="MotoRock, inicio">
          <img src="/assets/img/logo.png" alt="MotoRock" class="h-9 w-auto" />
          <span class="block w-px h-5 bg-line shrink-0" aria-hidden="true"></span>
          <span class="display font-extrabold text-lg tracking-tight leading-none select-none"><span class="text-ink">MOTO</span><span class="text-blue">ROCK</span></span>
        </a>
        <button id="menuClose" class="w-10 h-10 flex items-center justify-center text-ink" aria-label="Cerrar">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <nav class="flex flex-col px-5 py-4">${mob}</nav>
      <a href="${wa('Hola MotoRock, quiero consultar.')}" target="_blank" rel="noopener" class="btn btn-primary btn-label mx-5 mt-2">Escríbenos por WhatsApp</a>
    </div>`;
  }

  // ── FOOTER ──
  function footerHTML() {
    return `
    <footer class="bg-footer text-white/70">
      <div class="bg-footer-2 border-b border-white/10">
        <div class="max-w-shell mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 class="display head-up font-semibold text-white text-xl">Súbete a la novedad</h3>
            <p class="mt-1.5 font-light text-white/60">Ofertas, eventos y lo nuevo en la tienda. Sin spam, palabra de fierrero.</p>
          </div>
          <form id="newsForm" class="flex w-full md:w-auto max-w-md">
            <input type="email" required placeholder="Tu correo" class="flex-1 md:w-72 bg-white/5 border border-white/15 text-white placeholder:text-white/40 px-4 h-12 outline-none focus:border-blue rounded-none" />
            <button type="submit" class="btn btn-primary btn-label h-12 px-6 shrink-0">Suscribirme</button>
          </form>
        </div>
      </div>
      <div class="max-w-shell mx-auto px-5 sm:px-8 py-14">
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-8">
          <div class="col-span-2 lg:col-span-2">
            <a href="/" class="inline-block mb-4"><span class="display font-extrabold text-xl text-white tracking-tight">MOTOROCK</span></a>
            <p class="font-light text-white/55 max-w-xs leading-relaxed">Tu tienda motera en Talca. Vestimenta, repuestos, motos y taller — la vuelta completa para el rider del Maule.</p>
            <div class="flex items-center gap-3 mt-6">
              <a href="https://instagram.com/${CFG.instagram}" target="_blank" rel="noopener" aria-label="Instagram" class="w-10 h-10 flex items-center justify-center border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.62c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.17a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.17-.4-1.24-.06-1.59-.07-4.74-.07zm0 2.76a5.46 5.46 0 1 1 0 10.92 5.46 5.46 0 0 1 0-10.92zm0 9a3.54 3.54 0 1 0 0-7.08 3.54 3.54 0 0 0 0 7.08zm6.95-9.22a1.27 1.27 0 1 1-2.55 0 1.27 1.27 0 0 1 2.55 0z"/></svg>
              </a>
              <a href="${wa('Hola MotoRock, quiero consultar.')}" target="_blank" rel="noopener" aria-label="WhatsApp" class="w-10 h-10 flex items-center justify-center border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors">${WA_ICON}</a>
            </div>
          </div>
          <div>
            <span class="eyebrow text-white/50">Tienda</span>
            <ul class="mt-4 space-y-2.5 font-light">
              <li><a href="/tienda.html?cat=cascos" class="hover:text-white">Cascos</a></li>
              <li><a href="/tienda.html?cat=vestimenta" class="hover:text-white">Vestimenta</a></li>
              <li><a href="/tienda.html?cat=lubricantes" class="hover:text-white">Lubricantes</a></li>
              <li><a href="/tienda.html" class="hover:text-white">Ver todo</a></li>
            </ul>
          </div>
          <div>
            <span class="eyebrow text-white/50">Taller</span>
            <ul class="mt-4 space-y-2.5 font-light">
              <li><a href="/taller.html" class="hover:text-white">Mecánica General</a></li>
              <li><a href="/taller.html" class="hover:text-white">Afinación</a></li>
              <li><a href="/taller.html" class="hover:text-white">Frenos y Suspensión</a></li>
            </ul>
          </div>
          <div>
            <span class="eyebrow text-white/50">Contacto</span>
            <ul class="mt-4 space-y-2.5 font-light">
              <li><a href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener" class="hover:text-white tnum" id="ft-wa">+56 9 7696 7438</a></li>
              <li><a href="https://www.google.com/maps/search/?api=1&query=Avenida+2+Sur+771+Talca" target="_blank" rel="noopener" class="hover:text-white" id="ft-dir">Avenida 2 Sur 771</a></li>
              <li class="text-white/50" id="ft-ciudad">Talca, Maule</li>
            </ul>
          </div>
        </div>
      </div>
      <div class="border-t border-white/10">
        <div class="max-w-shell mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p class="text-sm text-white/45 font-light">© 2026 MotoRock · Tienda y taller de motos · Talca, Chile</p>
          <p class="text-sm text-white/45 font-light">Hecho con actitud motera 🏍️</p>
        </div>
      </div>
    </footer>`;
  }

  function fabHTML() {
    return `<a href="${wa('Hola MotoRock, quiero consultar.')}" target="_blank" rel="noopener" id="waFab" class="wa-fab" aria-label="Escríbenos por WhatsApp"><svg width="28" height="28" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg></a>`;
  }

  // Inyectar
  document.body.insertAdjacentHTML('afterbegin', navHTML());
  document.body.insertAdjacentHTML('beforeend', footerHTML() + fabHTML());

  // Refrescar datos desde el backend (no bloquea el render)
  fetch('/api/config').then(r => r.json()).then(c => {
    if (!c) return;
    Object.assign(CFG, c);
    const dir = document.getElementById('ft-dir');
    const ciu = document.getElementById('ft-ciudad');
    if (dir && c.direccion) dir.textContent = c.direccion.split(',')[0];
    if (ciu && c.ciudad) ciu.textContent = c.ciudad;
  }).catch(() => {});
})();
