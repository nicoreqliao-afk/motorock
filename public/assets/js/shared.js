// ============================================================
// INTERACCIONES COMPARTIDAS — se cargan DESPUÉS de components.js
// Cada bloque es defensivo: si el elemento no existe, no hace nada.
// ============================================================
(function () {
  const REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Scroll reveal ──
  (function () {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  })();

  // ── Hero carrusel ──
  (function () {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (slides.length < 2) return;
    let i = 0, timer = null;
    const INTERVAL = 5500;
    function go(n) {
      slides[i].classList.remove('is-active'); if (dots[i]) dots[i].classList.remove('is-active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active'); if (dots[i]) dots[i].classList.add('is-active');
    }
    function start() { if (REDUCE) return; stop(); timer = setInterval(() => go(i + 1), INTERVAL); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    dots.forEach((d, idx) => d.addEventListener('click', () => { go(idx); start(); }));
    const hero = document.querySelector('section[aria-label="Inicio"]');
    if (hero) { hero.addEventListener('mouseenter', stop); hero.addEventListener('mouseleave', start); }
    start();
  })();

  // ── Sombra del header al hacer scroll ──
  (function () {
    const hdr = document.getElementById('hdr');
    if (!hdr) return;
    const onScroll = () => hdr.classList.toggle('shadow-[0_1px_20px_rgba(0,0,0,0.08)]', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  })();

  // ── FAB de WhatsApp ──
  (function () {
    const fab = document.getElementById('waFab');
    if (!fab) return;
    const onScroll = () => fab.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  })();

  // ── Buscador expandible ──
  (function () {
    const btn = document.getElementById('searchBtn');
    const row = document.getElementById('searchRow');
    if (!btn || !row) return;
    btn.addEventListener('click', () => {
      row.classList.toggle('open');
      if (row.classList.contains('open')) { const inp = row.querySelector('input'); if (inp) setTimeout(() => inp.focus(), 120); }
    });
  })();

  // ── Menú móvil ──
  (function () {
    const btn = document.getElementById('menuBtn');
    const menu = document.getElementById('mobileMenu');
    const close = document.getElementById('menuClose');
    if (!btn || !menu) return;
    const open = () => { menu.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
    const shut = () => { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
    btn.addEventListener('click', open);
    if (close) close.addEventListener('click', shut);
    menu.querySelectorAll('.mob-link').forEach(a => a.addEventListener('click', shut));
  })();

  // ── Newsletter (solo front, sin backend) ──
  (function () {
    const form = document.getElementById('newsForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.innerHTML = '<p class="font-light text-white/90 py-3">¡Listo! Te avisaremos de lo nuevo. 🤘</p>';
    });
  })();
})();
