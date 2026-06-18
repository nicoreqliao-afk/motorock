// ============================================================
// CONTACTO — envía el formulario a POST /api/contacto
// ============================================================
(function () {
  const form = document.getElementById('contactoForm');
  if (!form) return;
  const $msg = document.getElementById('f-msg');
  const $btn = document.getElementById('f-submit');

  function feedback(texto, ok) {
    $msg.textContent = texto;
    $msg.className = 'text-sm font-light ' + (ok ? 'text-blue' : 'text-red-600');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const datos = {
      nombre: form.nombre.value.trim(),
      email: form.email.value.trim(),
      telefono: form.telefono.value.trim(),
      mensaje: form.mensaje.value.trim(),
    };

    if (!datos.nombre || !datos.email || !datos.mensaje) {
      feedback('Completa nombre, email y mensaje.', false);
      return;
    }

    $btn.disabled = true;
    $btn.style.opacity = '0.6';
    feedback('Enviando…', true);

    fetch('/api/contacto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    })
      .then(r => r.json().then(j => ({ status: r.status, j })))
      .then(({ status, j }) => {
        if (status === 201 && j.ok) {
          form.reset();
          feedback('¡Gracias! Tu mensaje llegó. Te respondemos pronto. 🤘', true);
        } else {
          feedback('Revisa los datos e inténtalo de nuevo.', false);
        }
      })
      .catch(() => feedback('No se pudo enviar. Escríbenos por WhatsApp mientras tanto.', false))
      .finally(() => { $btn.disabled = false; $btn.style.opacity = '1'; });
  });
})();
