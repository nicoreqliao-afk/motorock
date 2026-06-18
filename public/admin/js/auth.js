// ============================================================
// ADMIN LOGIN — POST /api/auth/login → guarda JWT
// ============================================================
(function () {
  // Si ya hay sesión, al dashboard
  if (localStorage.getItem('mr_token')) { location.href = '/admin/dashboard.html'; return; }

  const form = document.getElementById('loginForm');
  const msg = document.getElementById('loginMsg');
  const btn = document.getElementById('loginBtn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '';
    btn.disabled = true; btn.style.opacity = '0.6';

    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: document.getElementById('password').value }),
    })
      .then(r => r.json().then(j => ({ status: r.status, j })))
      .then(({ status, j }) => {
        if (status === 200 && j.ok && j.token) {
          localStorage.setItem('mr_token', j.token);
          location.href = '/admin/dashboard.html';
        } else if (status === 429) {
          msg.textContent = 'Demasiados intentos. Espera unos minutos.';
        } else {
          msg.textContent = j.error || 'Contraseña incorrecta';
        }
      })
      .catch(() => { msg.textContent = 'Error de conexión. Reintenta.'; })
      .finally(() => { btn.disabled = false; btn.style.opacity = '1'; });
  });
})();
